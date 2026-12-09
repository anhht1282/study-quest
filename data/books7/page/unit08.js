// 📖 Book pages — Unit 8 Changes to materials (Science 7). Format: BOOKPAGE_GUIDE.md
// Our own wording of Learner's Book pages 254–283; diagrams drawn for this game after the book's labelled diagrams.
(function () {
  // ---------- small SVG helpers (plain shapes; every label is <text data-vi>) ----------
  var INK = 'stroke="currentColor"';
  function svg(vb, body) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '" font-family="sans-serif" font-size="10">' + body + '</svg>';
  }
  // leader line from a part (x1,y1) to a label at (x2,y2); a = start | end | above | below
  function lab(x1, y1, x2, y2, en, vi, a) {
    var tx = x2, ty = y2 + 3.5, anchor = a || "start";
    if (anchor === "start") tx = x2 + 3;
    if (anchor === "end") tx = x2 - 3;
    if (anchor === "above") { anchor = "middle"; ty = y2 - 3; }
    if (anchor === "below") { anchor = "middle"; ty = y2 + 11; }
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" ' + INK + ' stroke-width="0.7"/>' +
      '<text x="' + tx + '" y="' + ty + '" text-anchor="' + anchor + '" fill="currentColor" data-vi="' + vi + '">' + en + '</text>';
  }
  // a free label (no leader line)
  function tx(x, y, en, vi, a, size) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || "middle") + '" fill="currentColor"' +
      (size ? ' font-size="' + size + '"' : '') + ' data-vi="' + vi + '">' + en + '</text>';
  }
  function rect(x, y, w, h, fill, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" ' + INK + ' stroke-width="0.7"' + (extra || '') + '/>';
  }
  function ball(x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="8" fill="' + c + '" ' + INK + ' stroke-width="0.6"/>'; }
  function circ(x, y, r, fill) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" ' + INK + ' stroke-width="0.5"/>'; }
  function path(d, fill, w) { return '<path d="' + d + '" fill="' + (fill || "none") + '" ' + INK + ' stroke-width="' + (w || 0.8) + '"/>'; }
  function arrow(x1, y, x2) { return '<path d="M' + x1 + ' ' + y + ' H' + x2 + ' M' + (x2 - 5) + ' ' + (y - 4) + ' L' + x2 + ' ' + y + ' L' + (x2 - 5) + ' ' + (y + 4) + '" fill="none" ' + INK + ' stroke-width="1.2"/>'; }

  var FE = "#e8892b", S = "#e3df3c", O = "#e0453a", H = "#f4f4f4", C = "#5a5a5a", MG = "#2e9e5b", CL = "#9bd03c", NA = "#8e5bb5";
  var LIQ = "#dbeaf7", GLASS = "none";

  // a word equation with particle pictures. parts: [cx, [[dx, dy, colour], …], en, vi] or [cx, "+" | "→"]
  function eqn(w, parts) {
    var s = "";
    parts.forEach(function (p) {
      if (typeof p[1] === "string") { s += tx(p[0], 68, p[1], p[1], "middle", 13); return; }
      p[1].forEach(function (b) { s += ball(p[0] + b[0], 30 + b[1], b[2]); });
      s += tx(p[0], 68, p[2], p[3]);
    });
    return svg("0 0 " + w + " 78", s);
  }
  // a test tube: left x, top y, height h, liquid from y = top + fill
  function tube(x, y, h, fill, colour) {
    var b = y + h;
    var s = "";
    if (fill != null) s += '<path d="M' + (x + 0.5) + ' ' + (y + fill) + ' V' + (b - 6) + ' Q' + (x + 8) + ' ' + (b + 3) + ' ' + (x + 15.5) + ' ' + (b - 6) + ' V' + (y + fill) + ' Z" fill="' + (colour || LIQ) + '"/>';
    return s + path("M" + x + " " + y + " V" + (b - 6) + " Q" + (x + 8) + " " + (b + 4) + " " + (x + 16) + " " + (b - 6) + " V" + y);
  }
  function bubbles(x, y) { return circ(x, y, 1.5, "#fff") + circ(x + 4, y - 8, 1.3, "#fff") + circ(x - 1, y - 16, 1.2, "#fff") + circ(x + 3, y - 24, 1.1, "#fff"); }

  // ---------- 8.1 ----------
  var figIronSulfur = eqn(300, [[45, [[0, 0, FE]], "iron", "sắt"], [92, "+"], [140, [[0, 0, S]], "sulfur", "lưu huỳnh"], [190, "→"], [245, [[-8, 0, FE], [8, 0, S]], "iron sulfide", "iron sulfide (sắt sulfide)"]]);
  var figWater = eqn(300, [[55, [[-16, -12, H], [0, -12, O], [16, -12, H], [-16, 12, H], [0, 12, O], [16, 12, H]], "water", "nước"], [110, "→"],
    [160, [[-8, 0, O], [8, 0, O]], "oxygen", "oxygen"], [205, "+"], [250, [[-8, -12, H], [8, -12, H], [-8, 12, H], [8, 12, H]], "hydrogen", "hydrogen"]]);
  var figCarbon = eqn(300, [[40, [[0, 0, C]], "carbon", "carbon"], [85, "+"], [135, [[-8, 0, O], [8, 0, O]], "oxygen", "oxygen"], [185, "→"],
    [245, [[-16, 0, O], [0, 0, C], [16, 0, O]], "carbon dioxide", "carbon dioxide"]]);
  var figMgO = eqn(320, [[50, [[-12, 0, MG], [12, 0, MG]], "magnesium", "magnesium"], [100, "+"], [145, [[-8, 0, O], [8, 0, O]], "oxygen", "oxygen"], [195, "→"],
    [260, [[-8, -12, MG], [8, -12, O], [-8, 12, MG], [8, 12, O]], "magnesium oxide", "magnesium oxide"]]);
  var figMgAcid = eqn(380, [[32, [[0, 0, MG]], "magnesium", "magnesium"], [70, "+"], [118, [[-8, -12, H], [8, -12, CL], [-8, 12, H], [8, 12, CL]], "hydrochloric acid", "hydrochloric acid"],
    [180, "→"], [245, [[-16, 0, CL], [0, 0, MG], [16, 0, CL]], "magnesium chloride", "magnesium chloride"], [300, "+"], [342, [[-8, 0, H], [8, 0, H]], "hydrogen", "hydrogen"]]);

  var figBurnMg = (function () {
    var s = "";
    [50, 150, 250].forEach(function (p, i) {
      s += path("M" + (p - 45) + " 14 L" + (p + 2) + " 20 M" + (p - 45) + " 22 L" + (p + 2) + " 22", "none", 1.6);
      if (i === 0) s += rect(p - 1.5, 22, 3, 70, "#b5b5b5");
      if (i === 1) s += '<ellipse cx="' + p + '" cy="55" rx="16" ry="34" fill="#fff6c2" stroke="none"/>' + rect(p - 2, 22, 4, 60, "#ffffff");
      if (i === 2) s += path("M" + p + " 22 l3 10 l-4 10 l4 10 l-4 10 l3 10 l-2 12", "none", 2.2);
    });
    return svg("0 0 300 122", s +
      tx(50, 112, "magnesium ribbon", "dải magnesium") +
      tx(150, 112, "burning – very bright", "đang cháy – rất chói") +
      tx(250, 112, "magnesium oxide", "magnesium oxide"));
  })();

  var figHydrogenTest = svg("-75 0 375 160",
    tube(50, 28, 110, 70) + rect(53, 128, 10, 3, "#888") + bubbles(56, 122) + bubbles(60, 112) +
    '<ellipse cx="58" cy="24" rx="12" ry="7" fill="#f1c9a5" ' + INK + ' stroke-width="0.6"/>' +
    lab(66, 105, 90, 100, "hydrochloric acid", "hydrochloric acid") +
    lab(63, 129, 90, 132, "magnesium", "magnesium") +
    lab(46, 22, 30, 14, "finger over the end", "bịt ngón tay ở miệng ống", "end") +
    arrow(150, 85, 175, 85) +
    tube(190, 28, 110, 70) + bubbles(196, 122) + bubbles(200, 112) +
    '<line x1="200" y1="26" x2="270" y2="8" stroke="#c8a26a" stroke-width="3"/>' +
    path("M196 26 Q192 16 199 8 Q203 16 201 20 Q206 18 204 26 Z", "#f6a33a", 0.6) +
    lab(196, 12, 170, 8, "squeaky pop", "tiếng nổ «pốp»", "end") +
    lab(245, 15, 252, 40, "lit splint", "que đóm đang cháy"));

  var figCollect = svg("-55 0 435 192",
    path("M60 70 V95 L35 160 Q35 168 43 168 H107 Q115 168 115 160 L90 95 V70 Z") +
    '<path d="M40.8 145 H109.2 L114.5 160 Q114.5 167.5 107 167.5 H43 Q35.5 167.5 35.5 160 Z" fill="' + LIQ + '"/>' +
    rect(80, 160, 16, 5, "#888") + rect(57, 60, 36, 14, "#e0a070") +
    path("M66 158 V36 M70 158 V36") + '<circle cx="68" cy="28" r="8" fill="none" ' + INK + ' stroke-width="0.8"/>' +
    path("M84 60 V48 H140 L238 160 Q246 168 252 160 V140", "none", 2.4) +
    '<rect x="201" y="122" width="128" height="47" fill="' + LIQ + '"/>' + path("M200 105 V170 H330 V105") +
    rect(232, 146, 46, 24, "#e3e3e3") +
    '<rect x="245.5" y="62" width="19" height="84" fill="' + LIQ + '"/>' + rect(245, 18, 20, 128, "none") +
    path("M265 40 h-5 M265 60 h-5 M265 80 h-5 M265 100 h-5 M265 120 h-5", "none", 0.6) +
    circ(255, 120, 1.6, "#fff") + circ(254, 100, 1.4, "#fff") + circ(256, 80, 1.3, "#fff") +
    lab(64, 28, 22, 28, "thistle funnel", "phễu thistle", "end") +
    lab(42, 128, 22, 118, "conical flask", "bình nón", "end") +
    lab(45, 158, 22, 160, "acid", "acid", "end") +
    lab(90, 163, 120, 182, "metal", "kim loại") +
    lab(115, 48, 115, 38, "delivery tube", "ống dẫn khí", "above") +
    lab(265, 26, 280, 22, "measuring cylinder", "ống đong (úp ngược)") +
    lab(256, 45, 280, 48, "hydrogen gas", "khí hydrogen") +
    lab(318, 140, 336, 118, "water", "nước") +
    lab(255, 166, 255, 172, "bee-hive shelf", "giá kê (bee-hive shelf)", "below"));

  // ---------- 8.2 ----------
  var figMixing = svg("0 0 260 150",
    rect(25, 12, 50, 48, GLASS) + '<rect x="25.5" y="28" width="49" height="31.5" fill="#ef7d6b"/>' +
    rect(185, 12, 50, 48, GLASS) + '<rect x="185.5" y="28" width="49" height="31.5" fill="#d9e36a"/>' +
    path("M80 50 L112 82 M107 82 h5 v-5", "none", 1.2) + path("M180 50 L148 82 M153 82 h-5 v-5", "none", 1.2) +
    rect(105, 88, 50, 50, GLASS) + '<rect x="105.5" y="104" width="49" height="33.5" fill="#4cbb7f"/>' +
    tx(50, 74, "acid", "acid") + tx(210, 74, "alkali", "kiềm") + tx(130, 150, "neutral", "trung tính"));

  var figBurettes = (function () {
    var s = "";
    [[60, 0, "#3f7fc0", "pH about 13", "pH khoảng 13"], [170, 25, "#4cbb7f", "pH 7 – neutral", "pH 7 – trung tính"], [280, 28, "#f2cf5b", "pH about 6", "pH khoảng 6"]].forEach(function (b) {
      var x = b[0], ly = 10 + b[1] * 2.6;
      s += '<rect x="' + (x + 0.5) + '" y="' + ly + '" width="13" height="' + (140 - ly) + '" fill="' + LIQ + '"/>' + rect(x, 6, 14, 134, "none");
      for (var t = 10; t <= 140; t += 13) s += '<line x1="' + (x + 14) + '" y1="' + t + '" x2="' + (x + 10) + '" y2="' + t + '" ' + INK + ' stroke-width="0.5"/>';
      s += path("M" + x + " 140 L" + (x + 5) + " 150 V160 M" + (x + 14) + " 140 L" + (x + 9) + " 150 V160") + rect(x + 1, 148, 12, 4, "#666");
      s += path("M" + (x - 3) + " 168 V178 L" + (x - 22) + " 222 H" + (x + 36) + " L" + (x + 17) + " 178 V168");
      s += '<path d="M' + (x - 14.5) + ' 205 H' + (x + 28.5) + ' L' + (x + 35) + ' 221.5 H' + (x - 21) + ' Z" fill="' + b[2] + '"/>';
      s += tx(x + 18, ly + 3, b[1] + " cm³", b[1] + " cm³", "start", 8);
      s += tx(x + 7, 238, b[3], b[4], "middle", 9);
    });
    return svg("-130 0 480 245", s + tx(78, 143, "50 cm³", "50 cm³", "start", 8) +
      lab(60, 50, 35, 50, "burette", "buret", "end") +
      lab(62, 100, 35, 100, "acid", "acid", "end") +
      lab(54, 185, 35, 185, "conical flask", "bình nón", "end") +
      lab(46, 214, 35, 214, "alkali + universal indicator", "kiềm + chất chỉ thị vạn năng", "end"));
  })();

  var figNeutralEq = eqn(380, [[42, [[-8, 0, H], [8, 0, CL]], "hydrochloric acid", "hydrochloric acid"], [92, "+"], [140, [[-16, 0, NA], [0, 0, O], [16, 0, H]], "sodium hydroxide", "sodium hydroxide"],
    [192, "→"], [245, [[-8, 0, NA], [8, 0, CL]], "sodium chloride", "sodium chloride"], [297, "+"], [340, [[-16, 0, H], [0, 0, O], [16, 0, H]], "water", "nước"]]);

  var figRainbow = (function () {
    var bands = [[40, 70, "#e2453a"], [70, 95, "#f2cf3b"], [95, 120, "#4cbb7f"], [120, 150, "#7fb4e6"], [150, 178, "#6a3d9a"]], s = "";
    bands.forEach(function (b) { s += '<rect x="100.5" y="' + b[0] + '" width="19" height="' + (b[1] - b[0]) + '" fill="' + b[2] + '"/>'; });
    s += '<path d="M100.5 178 V180 Q110 190 119.5 180 V178 Z" fill="#6a3d9a"/>' + rect(105, 176, 10, 6, "#ffffff");
    s += path("M100 15 V180 Q110 192 120 180 V15") + rect(40, 28, 60, 6, "#999") + rect(30, 10, 6, 180, "#999") + rect(15, 186, 50, 6, "#999");
    return svg("0 0 330 200", s +
      lab(120, 55, 140, 40, "red – strongly acidic", "đỏ – acid mạnh") +
      lab(120, 82, 140, 66, "yellow – weakly acidic", "vàng – acid yếu") +
      lab(120, 108, 140, 92, "acid and alkali neutralise", "acid và kiềm trung hoà nhau") +
      lab(120, 135, 140, 118, "light blue – weakly alkaline", "xanh lam nhạt – kiềm yếu") +
      lab(120, 165, 140, 144, "purple – strongly alkaline", "tím – kiềm mạnh") +
      lab(115, 180, 140, 175, "crystal of washing soda", "tinh thể washing soda") +
      lab(36, 22, 20, 8, "clamp stand", "giá kẹp", "start"));
  })();

  var figSoil = (function () {
    var s = "";
    // 1 add water
    s += tube(32, 50, 90, 50) + '<path d="M32.5 128 V134 Q40 143 47.5 134 V128 Z" fill="#9a7650"/>' +
      path("M70 22 L56 40 M58 30 L56 40 L64 36", "none", 1) + lab(66, 26, 80, 40, "water", "nước");
    // 2 shake
    s += tube(132, 50, 90, 50) + '<path d="M132.5 128 V134 Q140 143 147.5 134 V128 Z" fill="#9a7650"/>' +
      path("M118 150 Q140 162 162 150 M118 150 l3 -5 M118 150 l5 2 M162 150 l-3 -5 M162 150 l-5 2", "none", 1.2);
    // 3 filter
    s += tube(232, 70, 70, 50) + path("M210 22 L240 62 L270 22") + path("M218 26 L240 56 L262 26", "none", 0.6) +
      '<path d="M226 40 L254 40 L240 56 Z" fill="#9a7650"/>' +
      lab(262, 26, 282, 18, "filter funnel", "phễu lọc") + lab(255, 38, 282, 34, "filter paper", "giấy lọc") + lab(248, 130, 282, 130, "filtrate", "dịch lọc");
    // 4 test
    s += tube(332, 50, 90, 60, "#4cbb7f") + path("M352 10 L342 42", "none", 1.6) + '<ellipse cx="354" cy="10" rx="4" ry="6" fill="#d14545" stroke="none"/>' +
      lab(347, 30, 362, 30, "universal indicator", "chất chỉ thị vạn năng");
    return svg("0 0 445 175", s +
      tx(40, 170, "1 Add water.", "1 Thêm nước.") + tx(140, 170, "2 Shake.", "2 Lắc.") + tx(240, 170, "3 Filter.", "3 Lọc.") + tx(340, 170, "4 Test.", "4 Thử."));
  })();

  // ---------- 8.3 ----------
  var figPowder = svg("0 0 300 150",
    rect(90, 70, 60, 70, GLASS) + '<rect x="90.5" y="88" width="59" height="51.5" fill="#ef7d6b"/>' +
    path("M20 20 L118 58", "none", 3) + '<ellipse cx="120" cy="59" rx="7" ry="3" fill="#bbb" ' + INK + ' stroke-width="0.5"/>' +
    '<ellipse cx="220" cy="40" rx="30" ry="9" fill="none" ' + INK + ' stroke-width="0.8"/>' + '<ellipse cx="220" cy="38" rx="16" ry="4" fill="#bbb"/>' +
    lab(60, 38, 55, 55, "spatula", "thìa (spatula)", "end") +
    lab(220, 42, 220, 58, "indigestion powder", "bột chữa khó tiêu", "below") +
    lab(120, 115, 165, 115, "hydrochloric acid and", "hydrochloric acid và") +
    tx(168, 128, "universal indicator", "chất chỉ thị vạn năng", "start"));

  var figResults = (function () {
    var cols = [0, 60, 125, 190, 255, 320], rows = [["Powder", "Bột", "First try", "Lần 1", "Second try", "Lần 2", "Third try", "Lần 3", "Mean", "Trung bình"]], s = "";
    [["A", 10, 9, 11, 10], ["B", 6, 17, 16, 13], ["C", 24, 23, 25, 24]].forEach(function (r) {
      rows.push([r[0], r[0], String(r[1]), String(r[1]), String(r[2]), String(r[2]), String(r[3]), String(r[3]), String(r[4]), String(r[4])]);
    });
    rows.forEach(function (r, i) {
      var y = i * 22;
      if (i === 0) s += '<rect x="0" y="0" width="320" height="22" fill="#cfe6ea"/>';
      for (var c = 0; c < 5; c++) s += tx((cols[c] + cols[c + 1]) / 2, y + 15, r[c * 2], r[c * 2 + 1], "middle", 9.5);
    });
    for (var i = 0; i <= 4; i++) s += '<line x1="0" y1="' + i * 22 + '" x2="320" y2="' + i * 22 + '" ' + INK + ' stroke-width="0.6"/>';
    cols.forEach(function (x) { s += '<line x1="' + x + '" y1="0" x2="' + x + '" y2="88" ' + INK + ' stroke-width="0.6"/>'; });
    return svg("-2 -2 324 106", s + tx(160, 102, "number of spatulas used to neutralise the acid", "số thìa bột đã dùng để trung hoà acid", "middle", 8.5));
  })();

  // ---------- 8.4 ----------
  var figLimewater = (function () {
    var s = "";
    [[40, "#eef6fb", "clear", "trong"], [120, "#dfe9f1", "turning cloudy", "bắt đầu đục"], [200, "#f3f3ee", "cloudy (milky)", "vẩn đục (như sữa)"]].forEach(function (t) {
      s += tube(t[0] - 8, 20, 90, 35, t[1]) + path("M" + (t[0] + 2) + " 5 V95", "none", 1.4) + bubbles(t[0] + 2, 100);
      s += tx(t[0], 128, t[2], t[3]);
    });
    if (true) s += '<rect x="192.5" y="56" width="15" height="40" fill="#e9e9e2"/>';
    return svg("0 0 240 135", s);
  })();

  var figOxygen = svg("-65 0 385 165",
    tube(60, 40, 110, 60) + rect(63, 136, 10, 8, "#b9d36a") + bubbles(66, 128) +
    '<line x1="68" y1="38" x2="120" y2="2" stroke="#c8a26a" stroke-width="3"/>' + circ(68, 38, 3, "#f08a2e") +
    lab(60, 85, 40, 85, "hydrogen peroxide", "hydrogen peroxide", "end") +
    lab(62, 140, 40, 140, "piece of apple", "miếng táo", "end") +
    lab(100, 16, 130, 30, "glowing splint", "que đóm còn tàn đỏ") +
    arrow(185, 95, 215, 95) +
    tube(240, 40, 110, 60) + rect(243, 136, 10, 8, "#b9d36a") + bubbles(246, 128) +
    '<line x1="248" y1="38" x2="300" y2="2" stroke="#c8a26a" stroke-width="3"/>' +
    path("M244 38 Q240 26 248 18 Q252 28 250 30 Q256 28 253 38 Z", "#f6c33a", 0.6) +
    lab(248, 24, 262, 60, "relights", "bùng cháy lại"));

  var figCO2 = svg("-25 0 365 170",
    tube(80, 50, 100, 45, "#eef3f7") + bubbles(88, 140) + rect(78, 42, 20, 10, "#f0a04a") +
    path("M88 42 V22 H220 V140", "none", 2.2) +
    tube(212, 60, 90, 40, "#eef6fb") + bubbles(220, 138) +
    lab(80, 46, 50, 32, "rubber bung", "nút cao su", "end") +
    lab(150, 22, 150, 12, "delivery tube", "ống dẫn khí", "above") +
    lab(96, 120, 120, 110, "calcium carbonate +", "calcium carbonate +") +
    tx(123, 122, "hydrochloric acid", "hydrochloric acid", "start") +
    lab(228, 120, 250, 120, "limewater", "nước vôi trong") +
    lab(212, 150, 180, 162, "test tube", "ống nghiệm", "end"));

  var figCopper = svg("0 0 330 160",
    rect(40, 50, 60, 70, GLASS) + '<rect x="40.5" y="70" width="59" height="49.5" fill="#eef3f7"/>' +
    '<ellipse cx="70" cy="114" rx="22" ry="4" fill="#222"/>' + path("M60 115 L88 25", "none", 1.6) +
    arrow(125, 85, 170, 85) +
    rect(200, 40, 60, 60, GLASS) + '<rect x="200.5" y="55" width="59" height="44.5" fill="#1f8fd6"/>' +
    path("M190 100 H270 M198 100 L190 140 M262 100 L270 140", "none", 1.2) +
    path("M230 122 Q224 112 230 104 Q236 112 230 122 Z", "#6fb7ff", 0.5) + rect(226, 122, 8, 18, "#999") +
    tx(70, 140, "copper oxide (black)", "copper oxide (màu đen)") + tx(70, 153, "+ sulfuric acid", "+ sulfuric acid") +
    tx(230, 153, "copper sulfate (blue) + water", "copper sulfate (xanh lam) + nước") +
    tx(147, 76, "warm gently", "đun nhẹ", "middle", 8.5));

  var figPrecipitate = svg("-40 0 420 160",
    tube(60, 30, 110, 30, "#eef6fb") +
    '<path d="M61 100 Q68 90 74 100 Q70 110 62 108 Z M61 120 Q70 112 75 122 L75 132 Q68 140 61 132 Z" fill="#ffffff" ' + INK + ' stroke-width="0.4"/>' +
    path("M68 4 V22", "none", 1.6) + '<ellipse cx="68" cy="4" rx="4" ry="4" fill="#d14545" stroke="none"/>' +
    lab(70, 14, 95, 14, "calcium chloride solution", "dung dịch calcium chloride") +
    lab(60, 60, 40, 60, "silver nitrate", "silver nitrate", "end") +
    lab(75, 120, 100, 120, "white precipitate", "kết tủa trắng") + tx(103, 132, "(silver chloride)", "(silver chloride)", "start") +
    tube(240, 30, 110, 30, "#f3f3ee") + path("M250 10 V125", "none", 1.4) + bubbles(250, 130) +
    lab(250, 18, 280, 10, "carbon dioxide in", "sục khí carbon dioxide") +
    lab(256, 80, 275, 92, "limewater turns", "nước vôi trong hoá") + tx(278, 104, "cloudy", "vẩn đục", "start") +
    tx(68, 156, "two solutions → a solid", "hai dung dịch → chất rắn") + tx(248, 156, "gas + liquid → a solid", "khí + chất lỏng → chất rắn"));

  // Each part: its heading, ONE 💡 key idea, then short points (one fact each); ==…== marks the words to remember.
  (window.GAME_PAGE = window.GAME_PAGE || []).push({
    book: "s7", unit: 8,
    sections: {
      // ======================= 8.1 Simple chemical reactions =======================
      "8.1": {
        defs: {
          "physical properties": { en: "features you can observe or measure without making a new substance: colour, state, melting point, how heavy it is", vi: "đặc điểm quan sát hoặc đo được mà không tạo ra chất mới: màu, thể, nhiệt độ nóng chảy, nặng hay nhẹ" },
          "chemical properties": { en: "features that show how a substance reacts: how acidic or alkaline it is, what it reacts with and how readily", vi: "đặc điểm cho biết chất phản ứng thế nào: tính acid hay kiềm, phản ứng với gì và dễ đến đâu" },
          "reacts": { en: "changes with another substance so that new substances are made", vi: "biến đổi cùng một chất khác để tạo ra chất mới" },
          "combines": { en: "joins with another substance to make a new substance", vi: "kết hợp với một chất khác để tạo thành chất mới" },
          "chemical reaction": { en: "a change in which new substances are made", vi: "sự biến đổi trong đó có chất mới được tạo thành" },
          "reactants": { en: "the substances that react together at the start of a reaction", vi: "các chất phản ứng với nhau lúc bắt đầu phản ứng" },
          "products": { en: "the new substances made in a chemical reaction", vi: "các chất mới được tạo ra trong phản ứng hoá học" }
        },
        blocks: [
          { h: { en: "Chemical and physical properties", vi: "Tính chất hoá học và tính chất vật lí" } },
          { key: { en: "**Physical properties** say what a substance is like; **chemical properties** say how it reacts.",
                   vi: "**Tính chất vật lí (physical properties)** cho biết chất trông thế nào; **tính chất hoá học (chemical properties)** cho biết chất phản ứng ra sao." }, ideas: [0, 1] },
          { pts: [
            { en: "Physical properties: its colour; whether it is a solid, liquid or gas; its melting or boiling point; whether it is heavy or light.",
              vi: "Tính chất vật lí: màu sắc; ở thể rắn, lỏng hay khí; nhiệt độ nóng chảy hoặc sôi; nặng hay nhẹ." },
            { en: "Iron is a grey, heavy solid that melts at 1538 °C. Hydrochloric acid is a colourless liquid.",
              vi: "Sắt là chất rắn màu xám, nặng, nóng chảy ở 1538 °C. Hydrochloric acid là chất lỏng không màu." }
          ], ideas: [0] },
          { pts: [
            { en: "Chemical properties: how acidic or alkaline it is, how it **reacts** with water, acids or metals, and how readily it reacts.",
              vi: "Tính chất hoá học: tính acid hay kiềm mạnh đến đâu, **phản ứng (reacts)** thế nào với nước, acid hoặc kim loại, và phản ứng dễ hay khó." },
            { en: "Heated iron **combines** with sulfur to make iron sulfide; iron combines with oxygen to make iron oxide – ==rust==.",
              vi: "Sắt nóng **kết hợp (combines)** với lưu huỳnh tạo thành iron sulfide; sắt kết hợp với oxygen tạo thành iron oxide – ==gỉ sắt==." },
            { en: "A chemical property of hydrochloric acid: its pH is 2.",
              vi: "Một tính chất hoá học của hydrochloric acid: pH của nó bằng 2." }
          ], ideas: [1] },

          { h: { en: "Chemical changes", vi: "Biến đổi hoá học" } },
          { key: { en: "A physical change makes ==no new substance==; a chemical change ==makes new substances==.",
                   vi: "Biến đổi vật lí ==không tạo ra chất mới==; biến đổi hoá học ==tạo ra chất mới==." }, ideas: [2] },
          { pts: [
            { en: "When water freezes it only changes state: afterwards it is still water.",
              vi: "Khi nước đông đặc, nó chỉ đổi thể: sau đó vẫn là nước." },
            { en: "When iron and sulfur are heated together they make a new substance: the compound iron sulfide.",
              vi: "Khi đun nóng sắt với lưu huỳnh, chúng tạo ra một chất mới: hợp chất iron sulfide." }
          ], ideas: [2] },
          { fig: { svg: figIronSulfur, caption: { en: "Iron and sulfur particles join to make iron sulfide", vi: "Hạt sắt và hạt lưu huỳnh kết hợp tạo thành iron sulfide" }, wide: true } },
          { pts: [
            { en: "A new substance has formed, so a **chemical reaction** has happened: the iron atoms have joined and bonded with the sulfur atoms.",
              vi: "Đã có chất mới nên đã xảy ra **phản ứng hoá học (chemical reaction)**: nguyên tử sắt đã kết hợp và liên kết với nguyên tử lưu huỳnh." },
            { en: "The **reactants** are the substances that react together: here, iron and sulfur.",
              vi: "**Chất phản ứng (reactants)** là các chất phản ứng với nhau: ở đây là sắt và lưu huỳnh." },
            { en: "The **products** are the new substances made. This reaction has ==only one product==: iron sulfide.",
              vi: "**Sản phẩm (products)** là các chất mới được tạo ra. Phản ứng này ==chỉ có một sản phẩm==: iron sulfide." }
          ], ideas: [3] },
          { pts: [
            { en: "In some reactions one substance breaks apart into new ones: water can be split into oxygen and hydrogen.",
              vi: "Trong một số phản ứng, một chất tách ra thành các chất mới: nước có thể bị tách thành oxygen và hydrogen." }
          ], ideas: [4] },
          { fig: { svg: figWater, caption: { en: "Splitting water: one substance makes two new ones", vi: "Tách nước: một chất tạo ra hai chất mới" }, wide: true } },
          { pts: [
            { en: "Chemical reactions happen everywhere – inside plants as they grow and as they decay.",
              vi: "Phản ứng hoá học diễn ra ở khắp nơi – trong cây khi cây lớn lên và khi cây phân huỷ." },
            { en: "Reactions inside your body keep you alive, for example when you digest your food.",
              vi: "Các phản ứng trong cơ thể giữ cho em sống, ví dụ khi em tiêu hoá thức ăn." }
          ], ideas: [4] },

          { h: { en: "Burning", vi: "Sự cháy" } },
          { key: { en: "Burning is a chemical reaction: the burning substance ==reacts with oxygen in the air==.",
                   vi: "Sự cháy là phản ứng hoá học: chất cháy ==phản ứng với oxygen trong không khí==." }, ideas: [5] },
          { pts: [
            { en: "Sometimes ashes are left. They contain new substances called oxides.",
              vi: "Đôi khi cháy xong còn lại tro. Tro chứa các chất mới gọi là oxide." },
            { en: "Charcoal is the element carbon. Burning carbon combines with oxygen in the air to make the gas carbon dioxide.",
              vi: "Than củi là nguyên tố carbon. Khi cháy, carbon kết hợp với oxygen trong không khí tạo ra khí carbon dioxide." }
          ], ideas: [5] },
          { fig: { svg: figCarbon, caption: { en: "Burning charcoal: carbon + oxygen → carbon dioxide", vi: "Đốt than củi: carbon + oxygen → carbon dioxide" }, wide: true } },
          { pts: [
            { en: "Burning magnesium metal leaves a white powder: magnesium oxide, a new substance made from magnesium and oxygen.",
              vi: "Đốt kim loại magnesium còn lại bột trắng: magnesium oxide, chất mới tạo từ magnesium và oxygen." },
            { en: "Reactants: magnesium and oxygen. Product: magnesium oxide.",
              vi: "Chất phản ứng: magnesium và oxygen. Sản phẩm: magnesium oxide." },
            { en: "So a chemical property of magnesium is that ==it burns in air to form magnesium oxide==.",
              vi: "Vậy một tính chất hoá học của magnesium là ==cháy trong không khí tạo thành magnesium oxide==." }
          ], ideas: [5] },
          { fig: { svg: figMgO, caption: { en: "Burning magnesium: magnesium + oxygen → magnesium oxide", vi: "Đốt magnesium: magnesium + oxygen → magnesium oxide" }, wide: true } },

          { h: { en: "Think like a scientist: Burning magnesium", vi: "Tư duy như nhà khoa học: Đốt magnesium" } },
          { key: { en: "Burn a little magnesium ribbon and watch a new product form.",
                   vi: "Đốt một mẩu dải magnesium và quan sát sản phẩm mới hình thành." }, ideas: [6] },
          { pts: [
            { en: "You need: safety glasses, a Bunsen burner, a heat-proof mat, tongs and a piece of magnesium ribbon.",
              vi: "Cần: kính bảo hộ, đèn Bunsen, tấm lót chịu nhiệt, kẹp (tongs) và một mẩu dải magnesium." },
            { en: "Safety: wear safety glasses and ==never look straight at the flame== – the very bright light could harm your eyes.",
              vi: "An toàn: đeo kính bảo hộ và ==không nhìn thẳng vào ngọn lửa== – ánh sáng rất chói có thể hại mắt." }
          ], ideas: [6] },
          { pts: [
            { en: "1. Stand the Bunsen burner on the heat-proof mat.", vi: "1. Đặt đèn Bunsen trên tấm lót chịu nhiệt." },
            { en: "2. Hold a small piece of magnesium ribbon in the tongs.", vi: "2. Kẹp một mẩu nhỏ dải magnesium bằng kẹp." },
            { en: "3. Holding the tongs at arm's length, put the ribbon into the Bunsen flame.", vi: "3. Cầm kẹp xa người (duỗi thẳng tay), đưa dải magnesium vào lửa đèn Bunsen." },
            { en: "4. As soon as it catches fire, take it out of the flame.", vi: "4. Khi nó vừa bắt lửa thì lấy ra khỏi ngọn lửa." }
          ], ideas: [6] },
          { fig: { svg: figBurnMg, photo: {"src": "img/s7/p8-burnmg.webp", "w": 895, "h": 898, "by": "Scohen2017", "lic": "CC BY 4.0", "page": "https://commons.wikimedia.org/wiki/File:Blue_Money.jpg", "labels": [{"en": "burning magnesium", "vi": "magnesium đang cháy", "at": [72, 43], "to": [36, 30]}, {"en": "magnesium oxide smoke", "vi": "khói magnesium oxide", "at": [76, 20], "to": [46, 10]}, {"en": "tongs", "vi": "kẹp", "at": [52, 54.5], "to": [70, 72]}]}, caption: { en: "Grey ribbon → dazzling flame → white magnesium oxide", vi: "Dải kim loại xám → ngọn lửa chói → magnesium oxide màu trắng" }, wide: true } },
          { pts: [
            { en: "Not every metal has the same chemical properties as magnesium. Try holding copper, zinc or iron in the flame and record what happens.",
              vi: "Không phải kim loại nào cũng có tính chất hoá học giống magnesium. Thử hơ đồng, kẽm hoặc sắt trong lửa và ghi lại kết quả." }
          ], ideas: [6] },
          { q: [
            { en: "Describe what happens to the magnesium ribbon.", vi: "Mô tả điều xảy ra với dải magnesium." },
            { en: "Describe the substance that has been made.", vi: "Mô tả chất đã được tạo thành." },
            { en: "Name the reactants in this reaction.", vi: "Kể tên các chất phản ứng trong phản ứng này." },
            { en: "List every safety precaution you need for this experiment.", vi: "Liệt kê mọi biện pháp an toàn cần có trong thí nghiệm này." }
          ] },

          { h: { en: "Properties of reactants and products", vi: "Tính chất của chất phản ứng và sản phẩm" } },
          { key: { en: "The product's properties are ==quite different from the reactants'==.",
                   vi: "Tính chất của sản phẩm ==khác hẳn tính chất của các chất phản ứng==." }, ideas: [7] },
          { pts: [
            { en: "Magnesium: an element; a soft, shiny, malleable solid that conducts electricity and melts at 651 °C.",
              vi: "Magnesium: nguyên tố; chất rắn mềm, sáng bóng, dễ dát mỏng, dẫn điện, nóng chảy ở 651 °C." },
            { en: "Oxygen: an element; a colourless gas with no smell that does not conduct electricity and melts at −214 °C.",
              vi: "Oxygen: nguyên tố; chất khí không màu, không mùi, không dẫn điện, nóng chảy ở −214 °C." },
            { en: "Magnesium oxide: a compound; a white, powdery solid that does not conduct electricity and melts at 2800 °C.",
              vi: "Magnesium oxide: hợp chất; chất rắn màu trắng, dạng bột, không dẫn điện, nóng chảy ở 2800 °C." }
          ], ideas: [7] },
          { q: [
            { en: "Compare the melting points of magnesium, oxygen and magnesium oxide.", vi: "So sánh nhiệt độ nóng chảy của magnesium, oxygen và magnesium oxide." },
            { en: "Find **one** way in which magnesium oxide is like one of the reactants.", vi: "Tìm **một** điểm giống nhau giữa magnesium oxide và một trong các chất phản ứng." },
            { en: "Physical change or chemical reaction? Explain each: a) making toast b) chocolate melting c) fireworks going off d) ice melting e) coal burning f) a copper roof turning green.",
              vi: "Biến đổi vật lí hay phản ứng hoá học? Giải thích từng trường hợp: a) nướng bánh mì b) sô-cô-la chảy c) pháo hoa nổ d) nước đá tan e) than cháy f) mái đồng chuyển xanh." }
          ] },

          { h: { en: "Reactions with water", vi: "Phản ứng với nước" } },
          { key: { en: "Some substances react violently with water; ==others do not react with it at all==.",
                   vi: "Có chất phản ứng rất mạnh với nước; ==có chất hoàn toàn không phản ứng với nước==." }, ideas: [8] },
          { pts: [
            { en: "Potassium is a metal so soft you can cut it with a knife – a physical property.",
              vi: "Potassium là kim loại mềm đến mức cắt được bằng dao – đó là tính chất vật lí." },
            { en: "It is so reactive it is kept under oil, so it cannot react with water vapour in the air – a chemical property.",
              vi: "Nó dễ phản ứng đến mức phải ngâm trong dầu để không phản ứng với hơi nước trong không khí – đó là tính chất hoá học." },
            { en: "A tiny piece in a large trough of water gives off hydrogen, with ==so much heat that the gas burns==.",
              vi: "Một mẩu rất nhỏ thả vào chậu nước lớn giải phóng hydrogen, ==toả nhiều nhiệt đến mức khí bốc cháy==." },
            { en: "Safety: never do this yourself. If your teacher shows you, wear safety glasses, with a safety screen in front.",
              vi: "An toàn: em không được tự làm. Nếu giáo viên làm mẫu, em phải đeo kính bảo hộ và có tấm chắn an toàn phía trước." }
          ], ideas: [8] },

          { h: { en: "Reactions with acid", vi: "Phản ứng với acid" } },
          { key: { en: "Magnesium reacts with hydrochloric acid and gives off ==bubbles of hydrogen==.",
                   vi: "Magnesium phản ứng với hydrochloric acid và giải phóng ==bọt khí hydrogen==." }, ideas: [9] },
          { pts: [
            { en: "The bubbles show new substances are made: hydrogen gas and magnesium chloride.",
              vi: "Bọt khí cho thấy có chất mới được tạo ra: khí hydrogen và magnesium chloride." },
            { en: "This is another chemical property of magnesium.",
              vi: "Đây là một tính chất hoá học khác của magnesium." }
          ], ideas: [9] },
          { fig: { svg: figMgAcid, caption: { en: "magnesium + hydrochloric acid → magnesium chloride + hydrogen", vi: "magnesium + hydrochloric acid → magnesium chloride + hydrogen" }, wide: true } },
          { pts: [
            { en: "Bubbles tell you a gas is being made – but not ==which gas== it is.",
              vi: "Bọt khí cho biết có chất khí được tạo ra – nhưng không cho biết ==đó là khí gì==." },
            { en: "Test for hydrogen: hold a lit splint at the mouth of the test tube. Hydrogen burns with a ==squeaky pop==.",
              vi: "Thử hydrogen: đưa que đóm đang cháy tới miệng ống nghiệm. Hydrogen cháy với ==tiếng nổ «pốp» nhỏ==." },
            { en: "Keep a finger over the tube until the last moment: hydrogen is lighter than air, so it would escape.",
              vi: "Bịt ngón tay ở miệng ống đến phút cuối: hydrogen nhẹ hơn không khí nên sẽ bay mất." },
            { en: "The pop is hydrogen reacting with oxygen in the air to make water.",
              vi: "Tiếng «pốp» là lúc hydrogen phản ứng với oxygen trong không khí tạo thành nước." }
          ], ideas: [10] },
          { fig: { svg: figHydrogenTest, caption: { en: "Testing for hydrogen", vi: "Thử khí hydrogen" } } },
          { pts: [
            { en: "To make more hydrogen, collect the gas over water.",
              vi: "Muốn có nhiều hydrogen hơn, hãy thu khí qua nước." },
            { en: "Acid goes down a thistle funnel onto the metal in a conical flask.",
              vi: "Acid được đổ qua phễu thistle xuống kim loại trong bình nón." },
            { en: "The gas runs along a delivery tube into an upside-down measuring cylinder of water on a bee-hive shelf in a trough.",
              vi: "Khí theo ống dẫn khí sang ống đong đầy nước úp ngược trên giá kê đặt trong chậu nước." }
          ], ideas: [10] },
          { fig: { svg: figCollect, caption: { en: "Collecting hydrogen over water", vi: "Thu khí hydrogen qua nước" }, wide: true } },

          { h: { en: "Think like a scientist: Reactions with water and acid", vi: "Tư duy như nhà khoa học: Phản ứng với nước và acid" } },
          { key: { en: "Put metals in water and in acid to find out about their chemical properties.",
                   vi: "Cho các kim loại vào nước và vào acid để tìm hiểu tính chất hoá học của chúng." }, ideas: [11] },
          { pts: [
            { en: "You need: safety glasses, test tubes, a rack, water, hydrochloric acid and small pieces of metals such as magnesium, iron, copper and zinc.",
              vi: "Cần: kính bảo hộ, ống nghiệm, giá ống nghiệm, nước, hydrochloric acid và các mẩu nhỏ kim loại như magnesium, sắt, đồng, kẽm." },
            { en: "Safety: wear safety glasses and ==check the hazard warning labels== on the chemicals.",
              vi: "An toàn: đeo kính bảo hộ và ==chú ý nhãn cảnh báo nguy hiểm== trên hoá chất." },
            { en: "Part 1: put each metal in its own tube. Half-fill one tube at a time with water and record what you see in a table.",
              vi: "Phần 1: mỗi kim loại một ống. Lần lượt thêm nước đến nửa ống và ghi quan sát vào bảng." },
            { en: "Part 2: do the same with hydrochloric acid. If you see bubbles, test for hydrogen.",
              vi: "Phần 2: làm như vậy với hydrochloric acid. Nếu thấy bọt khí, hãy thử hydrogen." },
            { en: "For each reaction with acid, write down the reactants and the products.",
              vi: "Với mỗi phản ứng với acid, viết ra các chất phản ứng và sản phẩm." }
          ], ideas: [11] },
          { q: [
            { en: "What safety precautions did you take? Explain how you tested for hydrogen.", vi: "Em đã thực hiện những biện pháp an toàn nào? Giải thích cách em đã thử hydrogen." },
            { en: "What difficulties did you have testing for hydrogen, and how did you try to overcome them? What did you find out about the metals?",
              vi: "Em gặp khó khăn gì khi thử hydrogen và đã khắc phục thế nào? Em tìm ra điều gì về tính chất hoá học của các kim loại?" },
            { en: "Give **two** chemical properties and **two** physical properties of magnesium.", vi: "Nêu **hai** tính chất hoá học và **hai** tính chất vật lí của magnesium." },
            { en: "What are the products when zinc reacts with hydrochloric acid?", vi: "Khi kẽm phản ứng với hydrochloric acid thì tạo ra những sản phẩm nào?" }
          ] }
        ]
      },
      // ======================= 8.2 Neutralisation =======================
      "8.2": {
        defs: {
          "neutralisation": { en: "the reaction of an acid with an alkali that cancels them out and makes a neutral solution (pH 7)", vi: "phản ứng giữa acid và kiềm làm chúng triệt tiêu nhau, tạo ra dung dịch trung tính (pH 7)" },
          "burette": { en: "a long glass tube marked in cm³, with a tap at the bottom, used to add a liquid very accurately", vi: "ống thuỷ tinh dài có vạch chia cm³ và khoá ở đầu dưới, dùng để thêm chất lỏng thật chính xác" },
          "neutralised": { en: "made neutral: an acid or alkali has been cancelled out so the pH is 7", vi: "đã được làm trung tính: acid hoặc kiềm đã bị triệt tiêu nên pH bằng 7" },
          "digest": { en: "to break food down in your body so it can be used", vi: "phân giải thức ăn trong cơ thể để cơ thể dùng được" },
          "indigestion": { en: "an uncomfortable feeling when your stomach makes too much acid", vi: "cảm giác khó chịu khi dạ dày tiết ra quá nhiều acid" },
          "bacteria": { en: "living things made of one tiny cell; millions live in your mouth", vi: "sinh vật chỉ gồm một tế bào rất nhỏ; hàng triệu con sống trong miệng em" },
          "decay": { en: "to rot and be slowly destroyed, like a tooth damaged by acid", vi: "bị mục, hỏng dần, như răng bị acid làm hại (sâu răng)" },
          "filtrate": { en: "the liquid that comes through the filter paper when you filter a mixture", vi: "chất lỏng chảy qua giấy lọc khi em lọc một hỗn hợp" }
        },
        blocks: [
          { h: { en: "Mixing acids and alkalis", vi: "Trộn acid với kiềm" } },
          { key: { en: "Acids and alkalis cancel each other out: mixed, they react to make a ==neutral solution==. This is **neutralisation**.",
                   vi: "Acid và kiềm triệt tiêu nhau: trộn vào, chúng phản ứng tạo ==dung dịch trung tính==. Đó là **phản ứng trung hoà (neutralisation)**." }, ideas: [0] },
          { pts: [
            { en: "Neutralisation is another chemical change.", vi: "Trung hoà là một biến đổi hoá học khác." },
            { en: "Being neutral is also a chemical property of a substance.", vi: "Tính trung tính cũng là một tính chất hoá học của chất." }
          ], ideas: [0] },
          { fig: { svg: figMixing, caption: { en: "Mixing acid and alkali to make a neutral solution", vi: "Trộn acid với kiềm tạo dung dịch trung tính" } } },
          { pts: [
            { en: "Add too much acid to an alkali and the liquid ends up acidic.", vi: "Thêm quá nhiều acid vào kiềm thì chất lỏng sẽ có tính acid." },
            { en: "Add too little and it stays alkaline.", vi: "Thêm quá ít thì chất lỏng vẫn có tính kiềm." },
            { en: "Adding the acid slowly, a few drops at a time, makes it easier to tell ==exactly when it is neutral==.",
              vi: "Thêm acid thật chậm, vài giọt một lần, sẽ dễ biết ==chính xác lúc dung dịch vừa trung tính==." }
          ], ideas: [1] },
          { q: [
            { en: "What colour is universal indicator in a neutral solution?", vi: "Chất chỉ thị vạn năng có màu gì trong dung dịch trung tính?" },
            { en: "What kind of reaction happens when an acid and an alkali are mixed?", vi: "Trộn acid với kiềm thì xảy ra loại phản ứng gì?" }
          ] },

          { h: { en: "Making a neutral solution", vi: "Tạo dung dịch trung tính" } },
          { key: { en: "A **burette** lets you neutralise an alkali ==very accurately==.",
                   vi: "**Buret (burette)** giúp em trung hoà kiềm ==thật chính xác==." }, ideas: [2] },
          { pts: [
            { en: "A burette is a long tube marked from 0 cm³ at the top to 50 cm³ at the bottom, with a tap at its lower end.",
              vi: "Buret là ống dài có vạch chia từ 0 cm³ ở trên đến 50 cm³ ở dưới, có khoá ở đầu dưới." },
            { en: "Universal indicator is added to the alkali in a conical flask under the burette.",
              vi: "Chất chỉ thị vạn năng được nhỏ vào kiềm trong bình nón đặt dưới buret." },
            { en: "The acid is added slowly, and the flask is shaken each time some acid goes in.",
              vi: "Acid được thêm từ từ, và lắc bình mỗi lần thêm acid." }
          ], ideas: [2] },
          { fig: { svg: figBurettes, photo: {"src": "img/s7/p8-burette.webp", "w": 750, "h": 1334, "by": "Kengksn", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Acid_and_Base_Titration.jpg", "labels": [{"en": "burette", "vi": "buret", "at": [62.5, 24], "to": [84, 18]}, {"en": "tap", "vi": "khoá buret", "at": [70, 54], "to": [86, 46]}, {"en": "clamp stand", "vi": "giá kẹp", "at": [7, 45], "to": [24, 36]}, {"en": "conical flask", "vi": "bình nón", "at": [42, 72], "to": [20, 66]}, {"en": "alkali + indicator", "vi": "kiềm + chất chỉ thị", "at": [58, 89], "to": [24, 90]}]}, caption: { en: "Using a burette to add acid to a flask of alkali", vi: "Dùng buret thêm acid vào bình đựng kiềm" }, wide: true } },
          { pts: [
            { en: "Diagram 1: no acid added yet; the pH in the flask is about 13. As acid goes in, the pH falls.",
              vi: "Hình 1: chưa thêm acid; pH trong bình khoảng 13. Khi thêm acid, pH giảm dần." },
            { en: "Diagram 2: after 25 cm³ of acid the pH is 7 – neutral. The acid has reacted with the alkali and **neutralised** it.",
              vi: "Hình 2: sau 25 cm³ acid, pH bằng 7 – trung tính. Acid đã phản ứng với kiềm và **trung hoà (neutralised)** nó." },
            { en: "Diagram 3: a little more acid (up to 28 cm³) and the pH is about 6 – the liquid is now ==weakly acidic==.",
              vi: "Hình 3: thêm một chút acid nữa (đến 28 cm³), pH khoảng 6 – chất lỏng giờ ==có tính acid yếu==." }
          ], ideas: [3] },
          { pts: [
            { en: "New substances form, so neutralisation is a chemical reaction.", vi: "Có chất mới được tạo thành, nên trung hoà là phản ứng hoá học." },
            { en: "Reactants: hydrochloric acid and sodium hydroxide (an alkali). Products: sodium chloride and water.",
              vi: "Chất phản ứng: hydrochloric acid và sodium hydroxide (một kiềm). Sản phẩm: sodium chloride và nước." }
          ], ideas: [4] },
          { fig: { svg: figNeutralEq, caption: { en: "Neutralisation: acid + alkali → a salt + water", vi: "Trung hoà: acid + kiềm → muối + nước" }, wide: true } },

          { h: { en: "Activity: Rainbow neutralisation", vi: "Hoạt động: «Cầu vồng» trung hoà" } },
          { key: { en: "Acid on top of washing soda in one tube shows ==all the colours of universal indicator==.",
                   vi: "Acid ở trên, washing soda ở dưới trong một ống nghiệm cho thấy ==mọi màu của chất chỉ thị vạn năng==." }, ideas: [5] },
          { pts: [
            { en: "You need: the apparatus in the diagram. Safety: wear safety glasses.", vi: "Cần: dụng cụ như hình. An toàn: đeo kính bảo hộ." },
            { en: "1. Fix a test tube in a clamp stand somewhere it will not be moved.", vi: "1. Kẹp ống nghiệm vào giá kẹp, đặt ở chỗ không bị xê dịch." },
            { en: "2. Put a crystal of washing soda at the bottom of the tube.", vi: "2. Cho một tinh thể washing soda xuống đáy ống." },
            { en: "3. Carefully add water until the tube is about two-thirds full. 4. Add a few drops of universal indicator.",
              vi: "3. Cẩn thận thêm nước đến khoảng hai phần ba ống. 4. Nhỏ vài giọt chất chỉ thị vạn năng." },
            { en: "5. Carefully pour some acid on top – ==do not shake the tube==. 6. Leave it to stand for a few days.",
              vi: "5. Cẩn thận rót một ít acid lên trên – ==không lắc ống==. 6. Để yên ống vài ngày." }
          ], ideas: [5] },
          { q: [
            { en: "What is the pH at the top of the tube, and at the bottom?", vi: "pH ở phần trên ống là bao nhiêu, ở đáy ống là bao nhiêu?" },
            { en: "Which part of the tube is the most alkaline?", vi: "Phần nào của ống có tính kiềm mạnh nhất?" },
            { en: "Why did the tube have to stay still for those few days?", vi: "Vì sao phải để ống yên trong mấy ngày đó?" },
            { en: "Which hazard symbols are on the equipment you used, and what do they mean?", vi: "Trên dụng cụ em dùng có những kí hiệu cảnh báo nào, và chúng có nghĩa gì?" }
          ] },

          { h: { en: "How does the rainbow appear?", vi: "«Cầu vồng» hình thành thế nào?" } },
          { key: { en: "Acid spreads down and alkali spreads up, so the colours run ==from strong acid at the top to strong alkali at the bottom==.",
                   vi: "Acid lan xuống, kiềm lan lên, nên các màu xếp ==từ acid mạnh ở trên đến kiềm mạnh ở dưới==." }, ideas: [6] },
          { fig: { svg: figRainbow, caption: { en: "The rainbow tube after a few days", vi: "Ống «cầu vồng» sau vài ngày" } } },
          { pts: [
            { en: "Top: the acid turns the indicator red – strongly acidic.", vi: "Trên cùng: acid làm chất chỉ thị chuyển đỏ – acid mạnh." },
            { en: "Acid particles slowly move down and mix with more water, so the indicator turns yellow – more weakly acidic.",
              vi: "Hạt acid dần đi xuống, hoà với nhiều nước hơn nên chất chỉ thị chuyển vàng – acid yếu hơn." },
            { en: "Middle: the acid and the washing soda solution mix, react and ==neutralise each other==.",
              vi: "Giữa ống: acid và dung dịch washing soda trộn lẫn, phản ứng và ==trung hoà lẫn nhau==." },
            { en: "Bottom: the washing soda dissolves; the indicator is purple or dark blue – washing soda is a strong alkali.",
              vi: "Đáy ống: washing soda tan ra; chất chỉ thị tím hoặc xanh đậm – washing soda là kiềm mạnh." },
            { en: "Its particles slowly move up and mix with more water, so the indicator turns lighter blue – more weakly alkaline.",
              vi: "Hạt washing soda dần đi lên, hoà với nhiều nước hơn nên chất chỉ thị chuyển xanh lam nhạt – kiềm yếu hơn." }
          ], ideas: [6] },
          { q: [
            { en: "How successful was your rainbow? Could you have done anything to improve it?", vi: "«Cầu vồng» của em thành công đến đâu? Em có thể làm gì để kết quả tốt hơn?" }
          ] },

          { h: { en: "Neutralisation in everyday life", vi: "Phản ứng trung hoà trong đời sống" } },
          { key: { en: "Neutralisation helps us every day: for stomachs, teeth, lakes and crops.",
                   vi: "Phản ứng trung hoà giúp ích mỗi ngày: cho dạ dày, răng, hồ nước và cây trồng." }, ideas: [7, 8, 9, 10] },
          { h: { en: "Indigestion", vi: "Chứng khó tiêu" } },
          { key: { en: "Too much stomach acid causes **indigestion**; ==alkaline medicines neutralise it==.",
                   vi: "Dạ dày tiết quá nhiều acid gây **chứng khó tiêu (indigestion)**; ==thuốc có tính kiềm trung hoà acid đó==." }, ideas: [7] },
          { pts: [
            { en: "Your stomach makes hydrochloric acid, which gives it the right conditions to **digest** your food.",
              vi: "Dạ dày tiết ra hydrochloric acid, tạo điều kiện thích hợp để **tiêu hoá (digest)** thức ăn." },
            { en: "Too much acid causes indigestion, which can be very uncomfortable.", vi: "Quá nhiều acid gây khó tiêu, có thể rất khó chịu." },
            { en: "The medicines that help are all alkalis that neutralise the acid. They are sometimes called antacids.",
              vi: "Các loại thuốc chữa đều là kiềm, trung hoà acid. Đôi khi chúng được gọi là thuốc kháng acid (antacids)." }
          ], ideas: [7] },
          { h: { en: "Toothpaste", vi: "Kem đánh răng" } },
          { key: { en: "Toothpaste contains alkali, so it ==neutralises the acid that harms your teeth==.",
                   vi: "Kem đánh răng chứa kiềm nên ==trung hoà acid làm hại răng==." }, ideas: [8] },
          { pts: [
            { en: "Millions of **bacteria** live in your mouth, feeding on bits of food left on your teeth.",
              vi: "Hàng triệu **vi khuẩn (bacteria)** sống trong miệng em, ăn những mẩu thức ăn còn dính trên răng." },
            { en: "As they feed they make acid, which damages your teeth and makes them **decay**.",
              vi: "Khi ăn, chúng tạo ra acid làm hỏng răng và làm răng bị **sâu (decay)**." }
          ], ideas: [8] },
          { h: { en: "Neutralising lakes", vi: "Trung hoà hồ nước" } },
          { key: { en: "Some countries drop alkalis into lakes to ==neutralise acid rain==.",
                   vi: "Một số nước thả chất kiềm xuống hồ để ==trung hoà mưa acid==." }, ideas: [9] },
          { pts: [
            { en: "In some places harmful chemicals in the air make the rain acidic.", vi: "Ở một số nơi, hoá chất độc hại trong không khí làm nước mưa có tính acid." },
            { en: "Acid rain damages trees and changes the pH of lakes, rivers and ponds.", vi: "Mưa acid làm hại cây cối và làm thay đổi pH của hồ, sông, ao." },
            { en: "The plants and animals in the lakes cannot live in acid conditions.", vi: "Thực vật và động vật trong hồ không thể sống trong môi trường acid." }
          ], ideas: [9] },
          { h: { en: "Growing crops", vi: "Trồng trọt" } },
          { key: { en: "Farmers spread ==lime== on very acidic soil to neutralise it.",
                   vi: "Nông dân rải ==vôi== lên đất quá chua để trung hoà acid." }, ideas: [10] },
          { pts: [
            { en: "In some areas the soil is very acidic and plants do not grow well.", vi: "Ở một số vùng, đất rất chua và cây mọc không tốt." },
            { en: "Lime neutralises the acid, so the plants can grow better.", vi: "Vôi trung hoà acid, nhờ đó cây mọc tốt hơn." }
          ], ideas: [10] },
          { q: [
            { en: "Why is toothpaste alkaline?", vi: "Vì sao kem đánh răng có tính kiềm?" },
            { en: "Where does the acid in your mouth come from?", vi: "Acid trong miệng em từ đâu ra?" },
            { en: "Why do some countries drop an alkaline substance into lakes?", vi: "Vì sao một số nước thả chất có tính kiềm xuống hồ?" },
            { en: "What do farmers spread onto acidic soil? Explain why.", vi: "Nông dân rải gì lên đất chua? Giải thích vì sao." }
          ] },

          { h: { en: "Think like a scientist: Testing the pH of the soil", vi: "Tư duy như nhà khoa học: Thử pH của đất" } },
          { key: { en: "Shake soil with water, filter it, then test the liquid with universal indicator.",
                   vi: "Lắc đất với nước, lọc, rồi thử chất lỏng thu được bằng chất chỉ thị vạn năng." }, ideas: [11] },
          { pts: [
            { en: "You need: 2 test tubes, a beaker of water, a filter funnel, filter paper, universal indicator and a soil sample.",
              vi: "Cần: 2 ống nghiệm, một cốc nước, phễu lọc, giấy lọc, chất chỉ thị vạn năng và một mẫu đất." },
            { en: "1. Put some soil in a test tube and add water. 2. Shake the tube. 3. Filter the mixture.",
              vi: "1. Cho mẫu đất vào ống nghiệm và thêm nước. 2. Lắc ống. 3. Lọc hỗn hợp." },
            { en: "4. Add a few drops of universal indicator to the **filtrate** – ==the liquid that comes through the filter paper==.",
              vi: "4. Nhỏ vài giọt chất chỉ thị vạn năng vào **dịch lọc (filtrate)** – ==chất lỏng chảy qua giấy lọc==." },
            { en: "5. Record your results.", vi: "5. Ghi lại kết quả." }
          ], ideas: [11] },
          { fig: { svg: figSoil, caption: { en: "Testing the pH of soil", vi: "Thử pH của đất" }, wide: true } },
          { q: [
            { en: "Use books or the internet to find out which plants grow well in this kind of soil.", vi: "Dùng sách hoặc internet tìm xem loại cây nào mọc tốt trên loại đất này." }
          ] }
        ]
      },
      // ======================= 8.3 Investigating acids and alkalis =======================
      "8.3": {
        defs: {
          "remedy": { en: "a treatment for an illness or an injury", vi: "cách chữa trị (thuốc chữa) một bệnh hay một vết thương" },
          "variables": { en: "the things that can change in an investigation", vi: "những thứ có thể thay đổi trong một cuộc khảo sát" }
        },
        blocks: [
          { h: { en: "Asking questions", vi: "Đặt câu hỏi" } },
          { key: { en: "Scientists ask questions – and word them so they ==can be tested==.",
                   vi: "Nhà khoa học đặt câu hỏi – và viết sao cho câu hỏi ==kiểm chứng được==." }, ideas: [0, 1] },
          { pts: [
            { en: "How much lime should be added to an acid lake to neutralise it?",
              vi: "Cần thêm bao nhiêu vôi vào một hồ bị acid để trung hoà nó?" },
            { en: "Which is the best indigestion **remedy** – a treatment for an illness or injury?",
              vi: "Loại **thuốc chữa (remedy)** khó tiêu nào tốt nhất – thuốc chữa là cách chữa một bệnh hay vết thương?" },
            { en: "How much toothpaste is needed to neutralise the acid in your mouth?",
              vi: "Cần bao nhiêu kem đánh răng để trung hoà acid trong miệng?" }
          ], ideas: [0] },
          { pts: [
            { en: "'Which is the best remedy?' is not precise. Does 'best' mean nicest-tasting, cheapest, most effective or best value?",
              vi: "«Thuốc nào tốt nhất?» là câu hỏi chưa chính xác. «Tốt nhất» là ngon nhất, rẻ nhất, hiệu quả nhất hay đáng tiền nhất?" },
            { en: "A testable version: '==Which indigestion powder neutralises the acid using the least powder?=='",
              vi: "Câu hỏi kiểm chứng được: «==Bột chữa khó tiêu nào trung hoà được acid mà dùng ít bột nhất?==»" }
          ], ideas: [1] },

          { h: { en: "Think like a scientist: Asking questions", vi: "Tư duy như nhà khoa học: Đặt câu hỏi" } },
          { key: { en: "In a group, write down four questions about acids and alkalis that you could investigate.",
                   vi: "Theo nhóm, viết ra bốn câu hỏi về acid và kiềm mà nhóm có thể khảo sát." }, ideas: [2] },
          { pts: [
            { en: "Work in a group of three or four: discuss, then write down **four** questions.", vi: "Làm theo nhóm ba hoặc bốn bạn: thảo luận rồi viết ra **bốn** câu hỏi." },
            { en: "Share your ideas with the rest of the class.", vi: "Chia sẻ ý tưởng với cả lớp." }
          ], ideas: [2] },
          { q: [
            { en: "Could each of your questions be investigated?", vi: "Từng câu hỏi của nhóm em có khảo sát được không?" }
          ] },

          { h: { en: "Planning an investigation", vi: "Lập kế hoạch khảo sát" } },
          { key: { en: "Planning an investigation means designing an experiment – sometimes with ==a model instead of the real thing==.",
                   vi: "Lập kế hoạch khảo sát là thiết kế một thí nghiệm – đôi khi dùng ==mô hình thay cho vật thật==." }, ideas: [3] },
          { pts: [
            { en: "To test indigestion powders on stomach acid you cannot use your own stomach acid.", vi: "Để thử bột chữa khó tiêu với acid dạ dày, em không thể dùng acid trong dạ dày của chính mình." },
            { en: "Instead you use a model, such as a beaker of acid.", vi: "Thay vào đó em dùng một mô hình, ví dụ một cốc acid." }
          ], ideas: [3] },
          { pts: [
            { en: "There is a lot to think about: How will I make my test fair? What will I measure? How will I stay safe? What equipment do I need?",
              vi: "Có rất nhiều điều phải nghĩ: Làm sao để thí nghiệm công bằng? Mình đo cái gì? Giữ an toàn thế nào? Cần dụng cụ gì?" },
            { en: "What will I change, and what will I keep the same? The things that change are called **variables**.",
              vi: "Mình sẽ thay đổi cái gì và giữ nguyên cái gì? Những thứ thay đổi được gọi là **biến (variables)**." }
          ], ideas: [4] },
          { pts: [
            { en: "How will you know when the powder has neutralised the acid? What will you see happen?",
              vi: "Làm sao biết bột đã trung hoà acid? Em sẽ thấy điều gì xảy ra?" },
            { en: "How will you carry out the investigation, and how will you record the results?",
              vi: "Em sẽ tiến hành khảo sát thế nào, và ghi kết quả ra sao?" }
          ], ideas: [5] },

          { h: { en: "Think like a scientist: Planning an investigation", vi: "Tư duy như nhà khoa học: Lập kế hoạch khảo sát" } },
          { key: { en: "As a group, plan how to investigate one of your questions, then share the plan.",
                   vi: "Theo nhóm, lập kế hoạch khảo sát một câu hỏi của nhóm rồi chia sẻ kế hoạch." }, ideas: [6] },
          { pts: [
            { en: "In the same group, choose one of your questions and plan how you could investigate it.",
              vi: "Vẫn nhóm cũ, chọn một câu hỏi và lập kế hoạch cách khảo sát." },
            { en: "Then divide up the tasks: equipment list, method, safety, results table and so on.",
              vi: "Sau đó chia việc: danh sách dụng cụ, cách làm, an toàn, bảng kết quả…" },
            { en: "Each person makes something for a large sheet of paper to share with the class.",
              vi: "Mỗi bạn làm một phần để dán lên một tờ giấy lớn và chia sẻ với lớp." },
            { en: "Once your plan has been ==checked for safety==, you may be able to carry it out.",
              vi: "Khi kế hoạch đã được ==kiểm tra về an toàn==, nhóm có thể được làm thật." }
          ], ideas: [6] },
          { q: [
            { en: "How well did your group do? Was your plan safe? Would it work? Was the test fair?",
              vi: "Nhóm em làm tốt đến đâu? Kế hoạch có an toàn không? Có làm được không? Thí nghiệm có công bằng không?" }
          ] },

          { h: { en: "Which powder is best at neutralising acid?", vi: "Bột nào trung hoà acid tốt nhất?" } },
          { key: { en: "Marcus and Arun count ==how many spatulas of each powder== neutralise the same acid.",
                   vi: "Marcus và Arun đếm ==cần bao nhiêu thìa mỗi loại bột== để trung hoà cùng một lượng acid." }, ideas: [7] },
          { pts: [
            { en: "They put 20 cm³ of hydrochloric acid into each of three beakers. Its pH is 1, like the strong acid in your stomach.",
              vi: "Họ cho 20 cm³ hydrochloric acid vào mỗi cốc trong ba cốc. Acid có pH 1, giống acid mạnh trong dạ dày." },
            { en: "They add a few drops of universal indicator to each beaker.", vi: "Họ nhỏ vài giọt chất chỉ thị vạn năng vào mỗi cốc." },
            { en: "They add powder one spatula at a time until the acid is neutralised and ==the indicator turns green==.",
              vi: "Họ thêm bột từng thìa một cho đến khi acid được trung hoà và ==chất chỉ thị chuyển xanh lá==." },
            { en: "They do this with powders A, B and C, recording the number of spatulas each time.",
              vi: "Họ làm như vậy với bột A, B và C, ghi lại số thìa mỗi lần." }
          ], ideas: [7] },
          { fig: { svg: figPowder, caption: { en: "Adding indigestion powder to acid", vi: "Thêm bột chữa khó tiêu vào acid" } } },
          { pts: [
            { en: "First results: powder A needed 10 spatulas, B needed 6 and C needed 24.",
              vi: "Kết quả lần đầu: bột A cần 10 thìa, B cần 6 thìa và C cần 24 thìa." }
          ], ideas: [8] },
          { q: [
            { en: "The acid is pH 1. What should Marcus and Arun do to stay safe?", vi: "Acid có pH 1. Marcus và Arun nên làm gì để giữ an toàn?" },
            { en: "Which variables are kept the same? Which variable is changed? What is measured?", vi: "Những biến nào được giữ nguyên? Biến nào được thay đổi? Cái gì được đo?" },
            { en: "Which powder is the most effective, and which is the least effective?", vi: "Bột nào hiệu quả nhất, bột nào kém nhất?" },
            { en: "Is there enough evidence to be certain of those two answers?", vi: "Đã đủ bằng chứng để chắc chắn về hai câu trả lời đó chưa?" }
          ] },
          { pts: [
            { en: "They repeated the investigation twice more, so each powder has three results and a mean.",
              vi: "Họ làm lại thêm hai lần, nên mỗi loại bột có ba kết quả và một giá trị trung bình (mean)." },
            { en: "A: 10, 9, 11 – mean 10. B: 6, 17, 16 – mean 13. C: 24, 23, 25 – mean 24.",
              vi: "A: 10, 9, 11 – trung bình 10. B: 6, 17, 16 – trung bình 13. C: 24, 23, 25 – trung bình 24." }
          ], ideas: [9] },
          { fig: { svg: figResults, caption: { en: "All of Marcus and Arun's results", vi: "Toàn bộ kết quả của Marcus và Arun" }, wide: true } },
          { q: [
            { en: "Now which powder do you think is the most effective?", vi: "Giờ em nghĩ bột nào hiệu quả nhất?" },
            { en: "Which result looks 'wrong'? Suggest why they might have got it.", vi: "Kết quả nào trông «sai»? Thử giải thích vì sao họ có kết quả đó." },
            { en: "What should they have done about it? Should it be included when working out the mean?", vi: "Lẽ ra họ phải làm gì với nó? Có nên tính nó vào giá trị trung bình không?" }
          ] },
          { pts: [
            { en: "Three sets of results tell you much more than one: always ==look critically at the evidence== from an investigation.",
              vi: "Ba bộ kết quả cho biết nhiều hơn hẳn một bộ: luôn ==xem xét có phê phán bằng chứng== của một cuộc khảo sát." }
          ], ideas: [10] },
          { q: [
            { en: "What do the three sets of results tell you about carrying out an investigation? When you see evidence from someone else's investigation, what should you ask?",
              vi: "Ba bộ kết quả cho em biết gì về cách tiến hành khảo sát? Khi xem bằng chứng từ cuộc khảo sát của người khác, em cần hỏi gì?" }
          ] }
        ]
      },
      // ======================= 8.4 Detecting chemical reactions =======================
      "8.4": {
        defs: {
          "cloudy": { en: "milky, no longer clear: limewater turns cloudy when carbon dioxide passes through it", vi: "đục như sữa, không còn trong: nước vôi trong hoá vẩn đục khi có carbon dioxide đi qua" },
          "glowing": { en: "still red-hot at the tip but with no flame, like a splint that has just been blown out", vi: "đầu còn đỏ nhưng không có lửa, như que đóm vừa thổi tắt" },
          "precipitate": { en: "a solid that forms when two solutions (or a gas and a liquid) react", vi: "chất rắn tạo thành khi hai dung dịch (hoặc một chất khí và một chất lỏng) phản ứng với nhau" }
        },
        blocks: [
          { h: { en: "What happens in a chemical reaction", vi: "Điều gì xảy ra trong phản ứng hoá học" } },
          { key: { en: "In a reaction, reactants form new products – and ==clues== can tell you it has happened.",
                   vi: "Trong phản ứng, chất phản ứng tạo thành sản phẩm mới – và có những ==dấu hiệu== cho em biết điều đó." }, ideas: [0] },
          { pts: [
            { en: "How can you tell a reaction has taken place? Look out for clues that might mean it has.",
              vi: "Làm sao biết đã xảy ra phản ứng? Hãy để ý những dấu hiệu có thể cho thấy điều đó." }
          ], ideas: [0] },

          { h: { en: "A gas is given off", vi: "Có chất khí thoát ra" } },
          { key: { en: "One of the most useful clues is ==a gas being given off==.",
                   vi: "Một trong những dấu hiệu hữu ích nhất là ==có chất khí thoát ra==." }, ideas: [0] },
          { pts: [
            { en: "Three reactions show this, and each gas has its own test.", vi: "Ba phản ứng sau cho thấy điều đó, và mỗi khí có một phép thử riêng." }
          ], ideas: [0] },
          { h: { en: "Reaction 1", vi: "Phản ứng 1" } },
          { key: { en: "Magnesium in acid gives off hydrogen, which ==burns with a squeaky pop==.",
                   vi: "Magnesium trong acid giải phóng hydrogen, khí này ==cháy với tiếng nổ «pốp»==." }, ideas: [1] },
          { pts: [
            { en: "You saw this reaction, and learnt the test for hydrogen, in Topic 8.1.", vi: "Em đã thấy phản ứng này và học cách thử hydrogen ở bài 8.1." },
            { en: "magnesium + hydrochloric acid → magnesium chloride + hydrogen", vi: "magnesium + hydrochloric acid → magnesium chloride + hydrogen" }
          ], ideas: [1] },
          { h: { en: "Reaction 2", vi: "Phản ứng 2" } },
          { key: { en: "Baking powder and vinegar give off carbon dioxide, which turns limewater **cloudy**.",
                   vi: "Bột nở và giấm giải phóng carbon dioxide, khí này làm nước vôi trong hoá **vẩn đục (cloudy)**." }, ideas: [2] },
          { pts: [
            { en: "The test for carbon dioxide uses limewater.", vi: "Phép thử carbon dioxide dùng nước vôi trong (limewater)." },
            { en: "Bubble carbon dioxide through limewater and it turns from clear to ==milky and cloudy==.",
              vi: "Sục carbon dioxide qua nước vôi trong thì nó chuyển từ trong suốt sang ==đục như sữa==." }
          ], ideas: [2] },
          { fig: { svg: figLimewater, caption: { en: "Limewater turns cloudy as carbon dioxide bubbles through it", vi: "Nước vôi trong hoá đục khi sục carbon dioxide qua" } } },
          { h: { en: "Reaction 3", vi: "Phản ứng 3" } },
          { key: { en: "Apple in hydrogen peroxide gives off oxygen, which ==relights a glowing splint==.",
                   vi: "Táo trong hydrogen peroxide giải phóng oxygen, khí này ==làm que đóm còn tàn đỏ bùng cháy lại==." }, ideas: [3] },
          { pts: [
            { en: "Hydrogen peroxide reacts with chemicals in the apple, and the liquid bubbles.", vi: "Hydrogen peroxide phản ứng với các chất trong táo, và chất lỏng sủi bọt." },
            { en: "Test for oxygen: put a **glowing** splint in the mouth of the test tube. If the gas is oxygen, the splint relights.",
              vi: "Thử oxygen: đặt que đóm **còn tàn đỏ (glowing)** ở miệng ống nghiệm. Nếu là oxygen, que đóm bùng cháy lại." }
          ], ideas: [3] },
          { fig: { svg: figOxygen, caption: { en: "Oxygen relights a glowing splint", vi: "Oxygen làm que đóm còn tàn đỏ bùng cháy lại" } } },

          { h: { en: "Activity: Testing gases", vi: "Hoạt động: Thử các chất khí" } },
          { key: { en: "Make carbon dioxide and oxygen yourself, and test each gas.",
                   vi: "Tự tạo ra carbon dioxide và oxygen, rồi thử từng khí." }, ideas: [4, 5] },
          { pts: [
            { en: "You need: the apparatus in the diagrams. Safety: wear safety glasses.", vi: "Cần: dụng cụ như hình. An toàn: đeo kính bảo hộ." },
            { en: "Carbon dioxide: 1. Half-fill a test tube with limewater. 2. Put a little calcium carbonate in another tube.",
              vi: "Carbon dioxide: 1. Rót nước vôi trong vào một ống nghiệm đến nửa ống. 2. Cho một ít calcium carbonate vào ống khác." },
            { en: "3. Add some hydrochloric acid to the calcium carbonate. 4. Quickly fit the rubber bung and delivery tube.",
              vi: "3. Thêm hydrochloric acid vào calcium carbonate. 4. Nhanh chóng đậy nút cao su có ống dẫn khí." },
            { en: "5. Make sure the end of the delivery tube ==dips into the limewater==.", vi: "5. Đảm bảo đầu ống dẫn khí ==nhúng vào nước vôi trong==." }
          ], ideas: [4] },
          { fig: { svg: figCO2, caption: { en: "Testing for carbon dioxide", vi: "Thử khí carbon dioxide" }, wide: true } },
          { pts: [
            { en: "Oxygen: 1. Half-fill a test tube with hydrogen peroxide. 2. Add a spatula of manganese dioxide.",
              vi: "Oxygen: 1. Rót hydrogen peroxide vào ống nghiệm đến nửa ống. 2. Thêm một thìa manganese dioxide." },
            { en: "3. Hold a glowing splint in the neck of the test tube.", vi: "3. Đặt que đóm còn tàn đỏ vào cổ ống nghiệm." }
          ], ideas: [5] },
          { q: [
            { en: "Describe how the limewater changed when you tested for carbon dioxide.", vi: "Mô tả sự thay đổi của nước vôi trong khi em thử carbon dioxide." },
            { en: "Describe what happened to the glowing splint when you tested for oxygen.", vi: "Mô tả điều xảy ra với que đóm còn tàn đỏ khi em thử oxygen." },
            { en: "How easy were the gas tests? What difficulties did you have, and how did you try to overcome them?", vi: "Các phép thử khí có dễ làm không? Em gặp khó khăn gì và đã khắc phục thế nào?" }
          ] },

          { h: { en: "Other chemical reaction clues", vi: "Các dấu hiệu khác của phản ứng hoá học" } },
          { key: { en: "Other clues: a reactant disappears, the colour changes, heat is made, the pH changes or a solid forms.",
                   vi: "Dấu hiệu khác: chất phản ứng biến mất, màu thay đổi, có nhiệt toả ra, pH thay đổi hoặc có chất rắn tạo thành." }, ideas: [6, 7, 8, 9, 10] },
          { h: { en: "Reactant 'disappears'", vi: "Chất phản ứng «biến mất»" } },
          { key: { en: "A reactant can seem to vanish because it is ==used up== in the reaction.",
                   vi: "Chất phản ứng có thể như biến mất vì nó ==bị dùng hết== trong phản ứng." }, ideas: [6] },
          { pts: [
            { en: "When magnesium ribbon reacts with acid, hydrogen is made and the ribbon 'disappears'.", vi: "Khi dải magnesium phản ứng với acid, hydrogen được tạo ra và dải magnesium «biến mất»." },
            { en: "The magnesium combines with chlorine from the hydrochloric acid to form magnesium chloride.", vi: "Magnesium kết hợp với chlorine của hydrochloric acid tạo thành magnesium chloride." }
          ], ideas: [6] },
          { h: { en: "Colour change", vi: "Đổi màu" } },
          { key: { en: "Black copper oxide and sulfuric acid make a ==blue== solution of copper sulfate.",
                   vi: "Copper oxide màu đen và sulfuric acid tạo ra dung dịch copper sulfate ==màu xanh lam==." }, ideas: [7] },
          { pts: [
            { en: "Gently heat black copper oxide with sulfuric acid.", vi: "Đun nhẹ copper oxide màu đen với sulfuric acid." },
            { en: "copper oxide (black) + sulfuric acid → copper sulfate (blue) + water", vi: "copper oxide (đen) + sulfuric acid → copper sulfate (xanh lam) + nước" },
            { en: "Safety: if you try this in the lab, ==do not boil the blue liquid== – harmful fumes are given off.",
              vi: "An toàn: nếu làm trong phòng thí nghiệm, ==không đun sôi dung dịch xanh lam== – sẽ sinh ra khói độc hại." }
          ], ideas: [7] },
          { fig: { svg: figCopper, caption: { en: "A colour change: black solid → blue solution", vi: "Đổi màu: chất rắn đen → dung dịch xanh lam" }, wide: true } },
          { h: { en: "Heat is produced", vi: "Có nhiệt toả ra" } },
          { key: { en: "Some reactions ==give out heat==.", vi: "Một số phản ứng ==toả nhiệt==." }, ideas: [8] },
          { pts: [
            { en: "Potassium in water gives off hydrogen, and so much heat that the hydrogen burns.", vi: "Potassium thả vào nước giải phóng hydrogen và toả nhiều nhiệt đến mức hydrogen bốc cháy." },
            { en: "Safety: only a teacher should do the potassium reaction.", vi: "An toàn: phản ứng của potassium chỉ được do giáo viên làm." },
            { en: "When you added zinc to hydrochloric acid, hydrogen was given off and the test tube felt hot.", vi: "Khi em cho kẽm vào hydrochloric acid, khí hydrogen thoát ra và ống nghiệm nóng lên khi cầm." }
          ], ideas: [8] },
          { h: { en: "Change in pH", vi: "Thay đổi pH" } },
          { key: { en: "Neutralising an alkali ==changes the pH==.", vi: "Trung hoà một kiềm thì ==pH thay đổi==." }, ideas: [9] },
          { pts: [
            { en: "This is a neutralisation reaction: acid from a burette is added to sodium hydroxide in a flask.", vi: "Đây là phản ứng trung hoà: thêm acid từ buret vào sodium hydroxide trong bình." },
            { en: "sodium hydroxide + hydrochloric acid → sodium chloride + water", vi: "sodium hydroxide + hydrochloric acid → sodium chloride + nước" }
          ], ideas: [9] },
          { h: { en: "A precipitate is formed", vi: "Có kết tủa tạo thành" } },
          { key: { en: "Two solutions can react to make a solid: a **precipitate**.",
                   vi: "Hai dung dịch có thể phản ứng tạo ra chất rắn: **kết tủa (precipitate)**." }, ideas: [10] },
          { pts: [
            { en: "Mix solutions of silver nitrate and calcium chloride: a solid forms. Here it is silver chloride.",
              vi: "Trộn dung dịch silver nitrate với dung dịch calcium chloride: có chất rắn tạo thành. Ở đây là silver chloride." },
            { en: "silver nitrate + calcium chloride → silver chloride + calcium nitrate", vi: "silver nitrate + calcium chloride → silver chloride + calcium nitrate" },
            { en: "Limewater is calcium hydroxide solution. It goes cloudy with carbon dioxide because ==a precipitate of calcium carbonate== forms.",
              vi: "Nước vôi trong là dung dịch calcium hydroxide. Nó hoá đục với carbon dioxide vì ==tạo ra kết tủa calcium carbonate==." },
            { en: "A gas added to a liquid made a solid: calcium hydroxide + carbon dioxide → calcium carbonate + water.",
              vi: "Thêm khí vào chất lỏng mà tạo ra chất rắn: calcium hydroxide + carbon dioxide → calcium carbonate + nước." }
          ], ideas: [10] },
          { fig: { svg: figPrecipitate, photo: {"src": "img/s7/p8-agcl.webp", "w": 608, "h": 749, "by": "Luisbrudna", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Silver_chloride_(AgCl).jpg", "labels": [{"en": "white precipitate", "vi": "kết tủa trắng", "at": [56.6, 70], "to": [80, 60]}, {"en": "clear solution", "vi": "dung dịch trong", "at": [40.8, 66.7], "to": [16, 78]}, {"en": "test tube", "vi": "ống nghiệm", "at": [35.5, 12], "to": [14, 24]}]}, caption: { en: "Two precipitates: silver chloride, and calcium carbonate in limewater", vi: "Hai kết tủa: silver chloride, và calcium carbonate trong nước vôi trong" }, wide: true } },

          { h: { en: "Think like a scientist: Chemical reactions or not?", vi: "Tư duy như nhà khoa học: Có phải phản ứng hoá học không?" } },
          { key: { en: "Try some of eight experiments and use the clues to decide ==whether a reaction happened==.",
                   vi: "Làm một số trong tám thí nghiệm và dựa vào dấu hiệu để quyết định ==có phản ứng hay không==." }, ideas: [11] },
          { pts: [
            { en: "Safety: before any reaction, carry out a risk assessment and think how you will stay safe. Wear safety glasses.",
              vi: "An toàn: trước mỗi phản ứng phải đánh giá rủi ro và nghĩ cách giữ an toàn. Đeo kính bảo hộ." },
            { en: "A: Stir some black copper oxide powder into about 150 cm³ of dilute sulfuric acid in a beaker.",
              vi: "A: Thêm bột copper oxide màu đen vào khoảng 150 cm³ sulfuric acid loãng trong cốc, khuấy nhẹ." },
            { en: "B: Drop a small piece of zinc into a test tube half full of dilute hydrochloric acid. Hold the tube – notice anything?",
              vi: "B: Cho một mẩu kẽm nhỏ vào ống nghiệm chứa nửa ống hydrochloric acid loãng. Cầm ống – em có nhận thấy gì không?" },
            { en: "C: Half-fill a test tube with limewater and blow gently into it through a straw.",
              vi: "C: Rót nước vôi trong đến nửa ống nghiệm và dùng ống hút thổi nhẹ vào." },
            { en: "D: Put a small piece of chocolate in a test tube and stand it in a beaker of hot water.",
              vi: "D: Cho một mẩu sô-cô-la vào ống nghiệm và đặt ống vào cốc nước nóng." }
          ], ideas: [11] },
          { pts: [
            { en: "E: Gently heat copper sulfate solution in an evaporating dish until it starts to spit; turn off the heat and let it cool.",
              vi: "E: Đun nhẹ dung dịch copper sulfate trong bát sứ đến khi bắt đầu bắn tóe; tắt lửa và để nguội." },
            { en: "F: Add universal indicator to sodium hydroxide in a conical flask, then acid from a burette until it turns green.",
              vi: "F: Nhỏ chất chỉ thị vạn năng vào sodium hydroxide trong bình nón, rồi thêm acid từ buret đến khi chuyển xanh lá." },
            { en: "G: Put a few spatulas of baking powder in a test tube and add vinegar.",
              vi: "G: Cho vài thìa bột nở vào ống nghiệm rồi thêm giấm." },
            { en: "H: Half-fill a test tube with silver nitrate solution and slowly add calcium chloride solution.",
              vi: "H: Rót dung dịch silver nitrate đến nửa ống nghiệm rồi thêm từ từ dung dịch calcium chloride." }
          ], ideas: [11] },
          { q: [
            { en: "For each experiment: what did you do, and what safety points did you think about?", vi: "Với mỗi thí nghiệm: em đã làm gì, và đã lưu ý những điều gì về an toàn?" },
            { en: "What do you observe? Has a chemical reaction taken place? What is your evidence?", vi: "Em quan sát thấy gì? Có phản ứng hoá học xảy ra không? Bằng chứng là gì?" },
            { en: "Which clues helped you decide whether a chemical reaction had taken place?", vi: "Những dấu hiệu nào giúp em quyết định có phản ứng hoá học hay không?" }
          ] }
        ]
      }
    }
  });
})();

// 🔭 Going further — "Did you know?" cards (one per point of each section's `extend`; BOOKPAGE_GUIDE.md)
(function (pg) {
  const s = pg.sections;
  s["8.1"].extend = [
    { src: 0, icon: "⚗️", tag: { en: "Metals", vi: "Kim loại" },
      q: { en: "Do all metals react with acid in the same way?", vi: "Mọi kim loại đều phản ứng với acid giống nhau à?" },
      a: { en: "Many follow one pattern: ==metal + acid → salt + hydrogen==, e.g. zinc + hydrochloric acid → zinc chloride + hydrogen. Speeds differ: magnesium fizzes fast, iron slowly, copper hardly reacts with dilute acid.",
           vi: "Nhiều kim loại theo một kiểu: kim loại + acid → muối + hydrogen, ví dụ zinc + hydrochloric acid → zinc chloride + hydrogen. Tốc độ khác nhau: magnesium sủi mạnh, sắt chậm hơn, đồng gần như không phản ứng với acid loãng." } },
    { src: 1, icon: "⚖️", tag: { en: "Mass", vi: "Khối lượng" },
      q: { en: "Is anything lost in a chemical reaction?", vi: "Trong phản ứng hoá học có gì bị mất đi không?" },
      a: { en: "No. Atoms are not lost or made, only rearranged, so ==the total mass stays the same==. You will meet this again as the law of conservation of mass (Natural Science 8).",
           vi: "Không. Nguyên tử không mất đi hay sinh ra mà chỉ sắp xếp lại, nên tổng khối lượng không đổi. Em sẽ gặp lại điều này ở định luật bảo toàn khối lượng (KHTN 8)." } },
    { src: 2, icon: "🍞", tag: { en: "Around you", vi: "Quanh em" },
      q: { en: "Which everyday changes are chemical?", vi: "Những biến đổi nào quanh em là biến đổi hoá học?" },
      a: { en: "Toasting bread, burning a honeycomb coal briquette, an iron nail rusting and a bronze statue turning green are chemical. ==Ice melting and chocolate melting are physical==.",
           vi: "Nướng bánh mì, đốt than tổ ong, đinh sắt bị gỉ, tượng đồng chuyển xanh là biến đổi hoá học. Nước đá tan, sô-cô-la chảy là biến đổi vật lí." } },
    { src: 3, icon: "📸", tag: { en: "History", vi: "Lịch sử" },
      q: { en: "Was burning magnesium ever useful?", vi: "Magnesium cháy từng được dùng vào việc gì?" },
      a: { en: "Yes – its ==dazzling white light== was once used in old camera flashes and in flares.",
           vi: "Có – ánh sáng trắng chói của nó từng được dùng trong đèn chụp ảnh thời xưa và trong pháo sáng." } },
    { src: 4, icon: "🔥", tag: { en: "Reactions", vi: "Phản ứng" },
      q: { en: "Can heating alone break a substance into new ones?", vi: "Chỉ đun nóng có làm một chất tách thành chất mới không?" },
      a: { en: "Yes – this is ==thermal decomposition==. For example, copper carbonate (a green solid) → copper oxide (a black solid) + carbon dioxide.",
           vi: "Có – đó là phản ứng phân huỷ do nhiệt. Ví dụ: copper carbonate (chất rắn xanh lục) → copper oxide (chất rắn đen) + carbon dioxide." } },
    { src: 5, icon: "🔍", tag: { en: "Clues", vi: "Dấu hiệu" },
      q: { en: "How can you tell heating copper carbonate is a reaction?", vi: "Sao biết đun copper carbonate là có phản ứng?" },
      a: { en: "One reactant (copper carbonate) makes two products (copper oxide and carbon dioxide). The solid turns ==from green to black==, and a gas turns limewater milky – the test for carbon dioxide.",
           vi: "Một chất phản ứng (copper carbonate) tạo hai sản phẩm (copper oxide, carbon dioxide). Chất rắn đổi từ xanh lục sang đen, và có khí làm nước vôi trong vẩn đục – phép thử carbon dioxide." } },
    { src: 6, icon: "🍋", tag: { en: "History", vi: "Lịch sử" },
      q: { en: "Where does the hydrogen from metal + acid come from?", vi: "Hydrogen khi kim loại gặp acid đến từ đâu?" },
      a: { en: "From the acid: ==all acids contain hydrogen== (HCl, H₂SO₄, HNO₃, CH₃COOH). Lavoisier once thought all acids contain oxygen, but HCl has none, so the idea was dropped.",
           vi: "Từ acid: mọi acid đều chứa hydrogen (HCl, H₂SO₄, HNO₃, CH₃COOH). Lavoisier từng cho rằng mọi acid đều chứa oxygen, nhưng HCl không có oxygen nên ý kiến ấy bị bỏ." } },
    { src: 7, icon: "📏", tag: { en: "Measuring", vi: "Đo đạc" },
      q: { en: "Does a longer magnesium strip make more hydrogen?", vi: "Dải magnesium dài hơn có tạo nhiều hydrogen hơn không?" },
      a: { en: "Yes. With excess acid all the magnesium reacts, so ==twice the magnesium gives twice the gas==. The gas pushes water out of an upside-down measuring cylinder in a trough; read the volume on its scale.",
           vi: "Có. Khi acid dư, toàn bộ magnesium phản ứng hết, nên magnesium gấp đôi cho khí gấp đôi. Khí đẩy nước ra khỏi ống đong úp ngược trong chậu nước; đọc thể tích trên vạch chia." } }
  ];
  s["8.2"].extend = [
    { src: 0, icon: "🌈", tag: { en: "Colours", vi: "Màu sắc" },
      q: { en: "What colour is universal indicator at each pH?", vi: "Chất chỉ thị vạn năng có màu gì ở từng pH?" },
      a: { en: "Red: strong acid (pH 1–2). Orange, yellow: weak acid. ==Green: neutral (pH 7)==. Blue: weak alkali. Purple: strong alkali (pH 13–14).",
           vi: "Đỏ: acid mạnh (pH 1–2). Cam, vàng: acid yếu. Xanh lá: trung tính (pH 7). Xanh lam: kiềm yếu. Tím: kiềm mạnh (pH 13–14)." } },
    { src: 1, icon: "🧂", tag: { en: "Names", vi: "Tên gọi" },
      q: { en: "What does an acid and an alkali always make?", vi: "Acid gặp kiềm luôn tạo ra gì?" },
      a: { en: "==A salt and water==. The salt is named from the metal in the alkali and the ending of the acid: hydrochloric → chloride, sulfuric → sulfate.",
           vi: "Muối và nước. Tên muối ghép từ kim loại của kiềm và đuôi của acid: hydrochloric → chloride, sulfuric → sulfate." } },
    { src: 2, icon: "🌾", tag: { en: "Vietnam", vi: "Việt Nam" },
      q: { en: "Do Vietnamese farmers use lime too?", vi: "Nông dân Việt Nam có dùng vôi không?" },
      a: { en: "Yes. The acid sulfate soils of the Mekong Delta are often limed, and shrimp and fish farmers spread lime in their ponds to ==raise the pH of the water==.",
           vi: "Có. Đất phèn chua ở Đồng bằng sông Cửu Long thường được bón vôi, và người nuôi tôm, cá rải vôi xuống ao để nâng pH của nước." } },
    { src: 3, icon: "🧪", tag: { en: "Lab tip", vi: "Mẹo thí nghiệm" },
      q: { en: "Why must the rainbow tube stay still?", vi: "Vì sao phải để yên ống «cầu vồng»?" },
      a: { en: "Shaking would mix the acid and alkali at once, so no bands could form. Left still, the particles ==spread (diffuse) only very slowly==.",
           vi: "Lắc sẽ trộn đều acid và kiềm ngay, các dải màu không kịp hình thành. Để yên thì các hạt chỉ lan dần (khuếch tán) rất chậm." } },
    { src: 4, icon: "🪨", tag: { en: "Rocks", vi: "Đá" },
      q: { en: "Why do acid rain and acidic soil wear away limestone?", vi: "Vì sao mưa acid và đất chua ăn mòn đá vôi?" },
      a: { en: "Acid + carbonate → salt + water + carbon dioxide. Limestone is mostly calcium carbonate: the CO₂ escapes and the calcium chloride washes away, so ==the rock loses mass==. Neutral or alkaline soil has almost no acid to do this.",
           vi: "Acid + carbonate → muối + nước + carbon dioxide. Đá vôi chủ yếu là calcium carbonate: CO₂ bay đi, calcium chloride tan và trôi đi, nên khối đá nhẹ dần. Đất trung tính hay kiềm hầu như không có acid để phản ứng." } },
    { src: 5, icon: "💎", tag: { en: "Crystals", vi: "Tinh thể" },
      q: { en: "How can you make blue copper sulfate crystals?", vi: "Làm tinh thể copper sulfate xanh lam thế nào?" },
      a: { en: "Acid + metal oxide → salt + water. Add black copper oxide to warm sulfuric acid until no more reacts, filter off the extra oxide, then ==let the filtrate evaporate slowly==.",
           vi: "Acid + oxide kim loại → muối + nước. Cho copper oxide đen vào sulfuric acid ấm đến khi không phản ứng thêm, lọc bỏ oxide thừa, rồi để dịch lọc bay hơi chậm." } },
    { src: 6, icon: "🌱", tag: { en: "Farming", vi: "Nông nghiệp" },
      q: { en: "How does neutralisation help make fertilisers?", vi: "Phản ứng trung hoà giúp làm phân bón thế nào?" },
      a: { en: "Potassium hydroxide + nitric acid → potassium nitrate + water. Ammonia (an alkaline gas) + nitric acid → ammonium nitrate. These salts contain nitrogen – taken from the air – so they ==help crops grow==.",
           vi: "Potassium hydroxide + nitric acid → potassium nitrate + nước. Ammonia (khí có tính kiềm) + nitric acid → ammonium nitrate. Các muối này chứa nitrogen (lấy từ không khí) nên giúp cây lớn." } }
  ];
  s["8.3"].extend = [
    { src: 0, icon: "🔤", tag: { en: "Words", vi: "Thuật ngữ" },
      q: { en: "What are the three kinds of variable called?", vi: "Ba loại biến có tên là gì?" },
      a: { en: "Independent: what you change (the powder). Dependent: what you measure (spatulas). Control: what you keep the same (volume and strength of acid, spatula size…).",
           vi: "Biến độc lập: thứ em thay đổi (loại bột). Biến phụ thuộc: thứ em đo (số thìa). Biến kiểm soát: thứ giữ nguyên (thể tích, độ mạnh của acid, cỡ thìa…)." } },
    { src: 1, icon: "🚩", tag: { en: "Results", vi: "Kết quả" },
      q: { en: "What should you do with a result that looks wrong?", vi: "Gặp kết quả trông «sai» thì làm gì?" },
      a: { en: "It is an ==anomalous result==: check it, repeat it and leave it out of the mean. Without the 6, B's mean is (17 + 16) ÷ 2 = 16.5 spatulas – so A is really the most effective.",
           vi: "Đó là kết quả bất thường: kiểm tra, làm lại và không tính vào trung bình. Bỏ số 6 thì trung bình của B là (17 + 16) ÷ 2 = 16,5 thìa – vậy A mới là bột hiệu quả nhất." } },
    { src: 2, icon: "🥽", tag: { en: "Safety", vi: "An toàn" },
      q: { en: "How do you stay safe with acid of pH 1?", vi: "Làm việc với acid pH 1 thế nào cho an toàn?" },
      a: { en: "It is ==corrosive==: wear safety glasses, wipe up spills at once and wash your hands after the experiment.",
           vi: "Nó có tính ăn mòn: đeo kính bảo hộ, lau ngay khi làm đổ và rửa tay sau thí nghiệm." } },
    { src: 3, icon: "💊", tag: { en: "Health", vi: "Sức khoẻ" },
      q: { en: "What is inside an antacid from the pharmacy?", vi: "Thuốc kháng acid ở hiệu thuốc chứa gì?" },
      a: { en: "Usually an ==alkaline substance== such as magnesium hydroxide, aluminium hydroxide or calcium carbonate.",
           vi: "Thường là một chất có tính kiềm như magnesium hydroxide, aluminium hydroxide hoặc calcium carbonate." } },
    { src: 4, icon: "⏱️", tag: { en: "Speed", vi: "Tốc độ" },
      q: { en: "How can you measure how fast a metal reacts with acid?", vi: "Đo tốc độ kim loại phản ứng với acid thế nào?" },
      a: { en: "Collect the hydrogen in a gas syringe and time how long it takes to make a fixed volume, e.g. 40 cm³. ==The shorter the time, the faster the reaction==.",
           vi: "Thu hydrogen bằng xi lanh thu khí và đo thời gian để được một thể tích cố định, ví dụ 40 cm³. Thời gian càng ngắn, phản ứng càng nhanh." } },
    { src: 5, icon: "🏁", tag: { en: "Fair test", vi: "Công bằng" },
      q: { en: "How do you make a race between metals fair?", vi: "So sánh các kim loại thế nào cho công bằng?" },
      a: { en: "==Change only the type of metal==. Keep the same volume and concentration of acid, mass of metal, form of metal (e.g. all powder) and temperature.",
           vi: "Chỉ thay đổi loại kim loại. Giữ nguyên thể tích và nồng độ acid, khối lượng kim loại, dạng kim loại (ví dụ đều là bột) và nhiệt độ." } },
    { src: 6, icon: "🌡️", tag: { en: "Heat", vi: "Nhiệt" },
      q: { en: "How can you compare the heat a reaction gives out?", vi: "So sánh nhiệt toả ra của phản ứng thế nào?" },
      a: { en: "Measure the acid's temperature before adding the metal and the highest one after: a bigger rise means more heat. Use the same volume of acid – ==the same heat warms a bigger volume less==.",
           vi: "Đo nhiệt độ acid trước khi cho kim loại và nhiệt độ cao nhất sau đó: tăng càng nhiều thì toả nhiệt càng nhiều. Dùng cùng thể tích acid – cùng nhiệt lượng làm thể tích lớn hơn nóng lên ít hơn." } },
    { src: 7, icon: "✍️", tag: { en: "Equations", vi: "Phương trình" },
      q: { en: "Is there a pattern for metals with hydrochloric acid?", vi: "Kim loại với hydrochloric acid có quy luật chung không?" },
      a: { en: "Yes: ==metal + hydrochloric acid → metal chloride + hydrogen==. For example, magnesium + hydrochloric acid → magnesium chloride + hydrogen.",
           vi: "Có: kim loại + hydrochloric acid → muối chloride của kim loại + hydrogen. Ví dụ magnesium + hydrochloric acid → magnesium chloride + hydrogen." } }
  ];
  s["8.4"].extend = [
    { src: 0, icon: "🍫", tag: { en: "Careful!", vi: "Cẩn thận!" },
      q: { en: "Do bubbles or melting always mean a reaction?", vi: "Sủi bọt hay tan chảy luôn là có phản ứng ư?" },
      a: { en: "No – one clue alone is not proof. Boiling water, an opened fizzy drink, melting chocolate and dissolving sugar make ==no new substance==: chocolate sets again when cool, and evaporating sugar water gives back the sugar.",
           vi: "Không – một dấu hiệu chưa đủ. Nước sôi, chai nước ngọt có ga khi mở, sô-cô-la chảy, đường tan đều không tạo chất mới: sô-cô-la nguội lại đông, cô cạn nước đường lại thu được đường." } },
    { src: 1, icon: "🌬️", tag: { en: "Your body", vi: "Cơ thể em" },
      q: { en: "Can your breath turn limewater cloudy?", vi: "Hơi thở của em có làm nước vôi trong vẩn đục không?" },
      a: { en: "Yes – ==breathed-out air has a lot of carbon dioxide==. A basin of limewater left in the yard also gets a white crust of calcium carbonate from the carbon dioxide in the air.",
           vi: "Có – hơi thở ra chứa nhiều carbon dioxide. Chậu nước vôi để ngoài sân lâu ngày cũng có váng trắng calcium carbonate do carbon dioxide trong không khí." } },
    { src: 2, icon: "🎆", tag: { en: "Colour", vi: "Màu sắc" },
      q: { en: "What colour flame does potassium burn with?", vi: "Potassium cháy với ngọn lửa màu gì?" },
      a: { en: "Lilac. Each metal gives a flame its own colour – that is where ==the colours of fireworks== come from.",
           vi: "Tím nhạt. Mỗi kim loại cho ngọn lửa một màu riêng – đó là nguồn gốc màu sắc của pháo hoa." } },
    { src: 3, icon: "🎞️", tag: { en: "History", vi: "Lịch sử" },
      q: { en: "How did silver chloride help make old photos?", vi: "Silver chloride từng giúp chụp ảnh thế nào?" },
      a: { en: "White silver chloride ==slowly darkens in light==, a property once used to make black-and-white photographic film.",
           vi: "Silver chloride màu trắng sẫm dần ngoài ánh sáng – tính chất từng được dùng để làm phim ảnh đen trắng." } },
    { src: 4, icon: "💧", tag: { en: "Solids", vi: "Chất rắn" },
      q: { en: "Why does a precipitate make a mixture cloudy?", vi: "Vì sao kết tủa làm hỗn hợp vẩn đục?" },
      a: { en: "It is an ==insoluble== solid: it does not dissolve, so the mixture turns cloudy and the solid settles. Silver nitrate + salty water gives white silver chloride. A solid that dissolves in water is soluble.",
           vi: "Đó là chất rắn không tan: nó không hoà vào nước nên hỗn hợp vẩn đục rồi chất rắn lắng xuống. Silver nitrate + nước muối tạo silver chloride trắng. Chất rắn tan được trong nước gọi là tan." } }
  ];
})((window.GAME_PAGE || []).find(function (p) { return p.book === "s7" && p.unit === 8; }));

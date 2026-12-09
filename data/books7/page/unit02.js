// 📖 Book pages — Unit 2 Materials and their structure (Science 7). Format: BOOKPAGE_GUIDE.md
// Our own wording of Learner's Book pages 23–63; diagrams drawn for this game after the book's labelled diagrams.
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
  // a label with no leader line
  function t(x, y, en, vi, anchor, extra) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "middle") + '" fill="currentColor" data-vi="' + vi + '"' + (extra || "") + '>' + en + '</text>';
  }
  // a symbol written inside an atom (dark or light ink chosen for the atom colour)
  function sym(x, y, s, ink) {
    return '<text x="' + x + '" y="' + (y + 3.5) + '" text-anchor="middle" fill="' + (ink || "#fff") + '" font-weight="bold" data-vi="' + s + '">' + s + '</text>';
  }
  function ball(x, y, r, fill) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" ' + INK + ' stroke-width="0.5"/>';
  }
  function rect(x, y, w, h, fill, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" ' + INK + ' stroke-width="0.8"' + (extra || "") + '/>';
  }
  function arrow(x1, y1, x2, y2, extra) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 6, w = 3;
    var bx = x2 - L * Math.cos(a), by = y2 - L * Math.sin(a);
    var p = [x2, y2, bx + w * Math.sin(a), by - w * Math.cos(a), bx - w * Math.sin(a), by + w * Math.cos(a)].map(function (n) { return n.toFixed(1); });
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '" ' + INK + ' stroke-width="1.1"' + (extra || "") + '/>' +
      '<polygon points="' + p[0] + ',' + p[1] + ' ' + p[2] + ',' + p[3] + ' ' + p[4] + ',' + p[5] + '" fill="currentColor"/>';
  }
  function balls(list, r, fill) { return list.map(function (p) { return ball(p[0], p[1], r, fill); }).join(""); }
  function grid(x0, y0, cols, rows, step, r, fill) {
    var s = "";
    for (var j = 0; j < rows; j++) for (var i = 0; i < cols; i++) s += ball(x0 + i * step, y0 + j * step, r, fill);
    return s;
  }
  var P = "#4a6fd1", WATER = "#cfe3f3", HOT = "#d9443a", O = "#e5533d", C = "#4d4d4d", H = "#f2f2f2", N = "#3b6fd1",
    FE = "#e07b39", S = "#e8d33a", GLASS = "none", GAUZE = "#bbbbbb", FLAME = "#7fb2ff";
  function bunsen(x, y) { // a Bunsen burner whose flame tip is at (x, y)
    return rect(x - 5, y + 22, 10, 40, "#8a8a8a") + rect(x - 15, y + 60, 30, 6, "#8a8a8a") +
      '<path d="M' + x + ' ' + (y + 22) + ' Q' + (x - 8) + ' ' + (y + 10) + ' ' + x + ' ' + y + ' Q' + (x + 8) + ' ' + (y + 10) + ' ' + x + ' ' + (y + 22) + ' Z" fill="' + FLAME + '"/>';
  }

  // ---------- 2.1 ----------
  var figContainers = svg("0 0 300 135",
    t(150, 14, "the same volume of water in each", "cùng một thể tích nước trong mỗi vật") +
    rect(39, 30, 22, 80, GLASS) + rect(40, 70, 20, 39, WATER, ' stroke="none"') + rect(31, 110, 38, 5, "#ddd") +
    rect(115, 96, 70, 14, GLASS, ' rx="3"') + rect(117, 102, 66, 7, WATER, ' stroke="none"') +
    rect(220, 50, 60, 60, GLASS) + rect(221, 92, 58, 17, WATER, ' stroke="none"') +
    t(50, 128, "measuring cylinder", "ống đong") + t(150, 128, "dish", "đĩa") + t(250, 128, "beaker", "cốc thí nghiệm"));

  var figHypothesis = (function () {
    var w = ["observe", "hypothesis", "test it", "theory"], v = ["quan sát", "giả thuyết", "kiểm tra", "lý thuyết"], s = "";
    w.forEach(function (x, i) {
      var bx = 4 + i * 92;
      s += rect(bx, 10, 76, 28, "#eef3fb", ' rx="6"') + t(bx + 38, 28, x, v[i]);
      if (i < 3) s += arrow(bx + 78, 24, bx + 91, 24);
    });
    return svg("0 0 360 48", s);
  })();

  var figParticles = (function () {
    var liquid = [[140, 100], [154, 101], [168, 99], [182, 100], [196, 101], [210, 100], [224, 99],
      [147, 87], [161, 88], [175, 86], [189, 88], [203, 87], [217, 88], [156, 75], [171, 74], [186, 76], [200, 75]];
    var gas = [[262, 40], [300, 30], [342, 45], [276, 75], [320, 68], [352, 92], [264, 104], [302, 100], [336, 112]];
    var arrows = gas.map(function (p, i) { var a = i * 2.1; return arrow(p[0] + 7 * Math.cos(a), p[1] + 7 * Math.sin(a), p[0] + 17 * Math.cos(a), p[1] + 17 * Math.sin(a)); }).join("");
    return svg("0 0 370 140",
      t(55, 16, "solid", "chất rắn", "middle", ' font-weight="bold"') + t(182, 16, "liquid", "chất lỏng", "middle", ' font-weight="bold"') + t(305, 16, "gas", "chất khí", "middle", ' font-weight="bold"') +
      grid(20, 40, 6, 5, 14, 7, P) + balls(liquid, 7, P) + balls(gas, 7, P) + arrows +
      t(55, 122, "fixed pattern, packed;", "xếp trật tự, khít nhau;", "middle", ' font-size="9"') + t(55, 133, "vibrate in place", "dao động tại chỗ", "middle", ' font-size="9"') +
      t(182, 122, "touching, but can", "chạm nhau nhưng có thể", "middle", ' font-size="9"') + t(182, 133, "move past each other", "trượt qua nhau", "middle", ' font-size="9"') +
      t(305, 122, "far apart,", "cách xa nhau,", "middle", ' font-size="9"') + t(305, 133, "move about freely", "chuyển động tự do", "middle", ' font-size="9"'));
  })();

  var figFlow = (function () {
    var board = function (x) { return rect(x, 100, 110, 8, "#e3c9a0"); };
    var trail = [];
    for (var i = 0; i < 7; i++) trail.push([160 + i * 9, 95], [164 + i * 9, 87 + (i % 2) * 2]);
    var gasIn = [[275, 92], [290, 85], [302, 94], [283, 72]], gasOut = [[262, 40], [282, 28], [306, 36], [322, 52], [250, 58], [330, 22]];
    return svg("0 0 360 132",
      board(5) + '<path d="M10 62 L42 50 L56 88 L24 100 Z" fill="none" ' + INK + ' stroke-width="0.8"/>' + grid(62, 66, 4, 4, 8, 4, P) +
      board(125) + '<path d="M128 60 L160 50 L172 86 L140 96 Z" fill="none" ' + INK + ' stroke-width="0.8"/>' + balls(trail, 4, P) +
      board(245) + rect(270, 60, 40, 40, GLASS) + balls(gasIn.concat(gasOut), 4, P) +
      t(60, 124, "solids cannot flow", "chất rắn không chảy") + t(180, 124, "liquids can flow", "chất lỏng chảy được") +
      t(300, 124, "gases flow and spread out", "chất khí chảy và lan ra"));
  })();

  // ---------- 2.2 ----------
  var figStates = svg("0 0 360 152",
    // kettle with steam
    rect(25, 60, 50, 42, "#cfe3f3", ' rx="8"') + '<path d="M75 70 L92 58 L94 62 L76 80 Z" fill="#cfe3f3" ' + INK + ' stroke-width="0.8"/>' +
    '<path d="M32 60 Q50 38 68 60" fill="none" ' + INK + ' stroke-width="2"/>' +
    '<path d="M92 52 Q86 44 92 36 Q98 28 92 20 M100 54 Q94 46 100 38" fill="none" stroke="#aaaaaa" stroke-width="2"/>' +
    // glass of water
    '<path d="M162 50 L198 50 L194 106 L166 106 Z" fill="none" ' + INK + ' stroke-width="0.9"/>' +
    '<path d="M163 62 L197 62 L194 105 L166 105 Z" fill="' + WATER + '"/>' +
    // ice cubes
    rect(290, 84, 14, 14, "#eaf5fc") + rect(306, 82, 14, 14, "#eaf5fc") + rect(298, 70, 14, 14, "#eaf5fc") + rect(314, 94, 14, 14, "#eaf5fc") +
    t(60, 120, "steam", "hơi nước nóng", "middle", ' font-weight="bold"') + t(180, 120, "water", "nước lỏng", "middle", ' font-weight="bold"') + t(308, 120, "ice", "nước đá", "middle", ' font-weight="bold"') +
    arrow(150, 22, 85, 22) + t(118, 14, "boiling", "sôi") + arrow(285, 22, 215, 22) + t(250, 14, "melting", "nóng chảy") +
    arrow(85, 132, 150, 132) + t(118, 146, "condensing", "ngưng tụ") + arrow(215, 132, 285, 132) + t(250, 146, "freezing", "đông đặc"));

  var figMeniscus = (function () {
    var s = rect(60, 10, 50, 130, GLASS) + '<path d="M61 139 L61 82 Q85 96 109 82 L109 139 Z" fill="' + WATER + '"/>';
    for (var v = 26; v <= 62; v += 2) {
      var y = 130 - (v - 30) * 3.5, big = v % 10 === 0;
      s += '<line x1="60" y1="' + y + '" x2="' + (big ? 72 : 66) + '" y2="' + y + '" ' + INK + ' stroke-width="0.6"/>';
      if (big) s += t(55, y + 3.5, String(v), String(v), "end");
    }
    return svg("0 0 300 150", s +
      '<line x1="85" y1="89" x2="226" y2="89" ' + INK + ' stroke-width="0.8" stroke-dasharray="4 3"/>' +
      '<ellipse cx="240" cy="89" rx="12" ry="6" fill="#fff" ' + INK + ' stroke-width="0.8"/>' + ball(236, 89, 3.5, "#5a3b1e") +
      lab(100, 85, 150, 30, "meniscus", "mặt khum") +
      t(125, 80, "read here", "đọc ở đây", "start") + t(240, 110, "eye level with", "mắt ngang với") + t(240, 121, "the meniscus", "mặt khum") +
      t(30, 148, "cm³", "cm³", "middle"));
  })();

  var figThermometer = (function () {
    var s = rect(60, 10, 14, 162, "#fff", ' rx="7"') + rect(64, 90, 6, 86, HOT, ' stroke="none"') + ball(67, 180, 12, HOT);
    for (var T = 0; T <= 50; T += 5) {
      var y = 160 - T * 2.8, big = T % 10 === 0;
      s += '<line x1="74" y1="' + y + '" x2="' + (big ? 82 : 78) + '" y2="' + y + '" ' + INK + ' stroke-width="0.6"/>';
      if (big) s += t(86, y + 3.5, String(T), String(T), "start", ' font-size="8"');
    }
    return svg("0 0 330 200", s + t(54, 20, "°C", "°C", "end") +
      lab(70, 90, 130, 80, "read at the top of the liquid", "đọc ở đỉnh cột chất lỏng") +
      lab(67, 130, 130, 125, "liquid expands and rises when hot", "chất lỏng nở ra, dâng lên khi nóng") +
      lab(100, 40, 130, 40, "scale in °C", "thang chia độ (°C)") +
      lab(79, 180, 130, 180, "bulb", "bầu nhiệt kế"));
  })();

  var figApparatus = svg("-110 0 460 205",
    rect(60, 185, 170, 8, "#7da36a") +
    '<path d="M110 120 L95 185 M190 120 L205 185 M150 120 L150 185 M100 120 L200 120" fill="none" ' + INK + ' stroke-width="2"/>' +
    rect(100, 116, 100, 4, GAUZE) +
    rect(121, 85, 58, 30, WATER, ' stroke="none"') + rect(120, 70, 60, 46, GLASS) +
    bunsen(150, 123) +
    rect(20, 180, 50, 6, "#8a8a8a") + rect(40, 20, 5, 160, "#a0a0a0") + rect(37, 35, 11, 10, "#666") +
    '<line x1="48" y1="40" x2="139" y2="40" ' + INK + ' stroke-width="2"/>' + rect(136, 35, 10, 9, "#666") +
    rect(139, 20, 5, 84, "#fff", ' rx="2"') + ball(141.5, 104, 3.5, HOT) +
    lab(40, 30, -5, 30, "clamp stand with boss", "giá kẹp có khớp nối", "end") +
    lab(70, 189, -5, 175, "heat-proof mat", "tấm lót chịu nhiệt", "end") +
    lab(144, 28, 232, 20, "thermometer", "nhiệt kế") +
    lab(180, 74, 232, 50, "beaker", "cốc thí nghiệm") +
    lab(170, 100, 232, 82, "water", "nước") +
    lab(198, 118, 232, 112, "gauze", "lưới tản nhiệt") +
    lab(200, 165, 232, 145, "tripod", "kiềng ba chân") +
    lab(155, 165, 232, 178, "Bunsen burner", "đèn Bunsen"));

  var figGraph = svg("0 0 300 172",
    arrow(40, 150, 285, 150) + arrow(40, 150, 40, 10) +
    '<path d="M40 132 Q115 62 170 42 L272 40" fill="none" stroke="' + HOT + '" stroke-width="2"/>' +
    t(34, 44, "100", "100", "end", ' font-size="8"') + t(34, 136, "20", "20", "end", ' font-size="8"') +
    '<line x1="38" y1="41" x2="42" y2="41" ' + INK + '/>' +
    t(225, 32, "boiling", "đang sôi") +
    t(160, 166, "time in minutes", "thời gian (phút)") +
    t(14, 85, "temperature in °C", "nhiệt độ (°C)", "middle", ' transform="rotate(-90 14 85)"'));

  // ---------- 2.3 ----------
  var figHeatSolid = (function () {
    var right = "", wiggle = "";
    for (var j = 0; j < 4; j++) for (var i = 0; i < 4; i++) {
      var x = 175 + i * 16, y = 28 + j * 16;
      right += ball(x, y, 6, P);
      if (i === 0 || i === 3) wiggle += '<path d="M' + (x + (i ? 9 : -9)) + ' ' + (y - 3) + ' Q' + (x + (i ? 11 : -11)) + ' ' + y + ' ' + (x + (i ? 9 : -9)) + ' ' + (y + 3) + '" fill="none" ' + INK + ' stroke-width="0.6"/>';
    }
    return svg("0 0 300 120",
      grid(30, 34, 4, 4, 12, 6, P) + arrow(92, 55, 150, 55) + t(121, 46, "heat energy in", "truyền nhiệt vào") +
      right + wiggle +
      t(48, 100, "particles packed,", "hạt khít nhau,") + t(48, 111, "vibrating a little", "dao động ít") +
      t(199, 100, "vibrate more and", "dao động mạnh hơn và") + t(199, 111, "take up more space", "chiếm nhiều chỗ hơn"));
  })();

  var figBoil = (function () {
    var liq = [];
    for (var i = 0; i < 17; i++) { liq.push([30 + i * 12, 110]); if (i < 16) liq.push([36 + i * 12, 99 + (i % 3)]); }
    var up = [[60, 62], [110, 40], [150, 70], [190, 30], [215, 58], [88, 22]];
    return svg("0 0 440 125",
      balls(liq, 6, P) + balls(up, 6, P) +
      up.map(function (p) { return arrow(p[0], p[1] - 8, p[0] + 3, p[1] - 19); }).join("") +
      lab(228, 104, 256, 104, "liquid: particles touch", "chất lỏng: hạt chạm nhau") +
      lab(216, 52, 256, 52, "enough energy: escape as a gas", "đủ năng lượng: thoát ra thành khí"));
  })();

  var figCold = (function () {
    var edge = [];
    for (var k = 0; k < 8; k++) { var f = 0.1 + k * 0.11; edge.push([200 + f * 95, 12 + f * 104]); }
    var gas = [[40, 30], [90, 55], [60, 90], [130, 25], [150, 80], [110, 110], [175, 50]];
    return svg("0 0 330 140",
      '<path d="M206 8 L320 8 L320 122 Z" fill="#d4d4d4" ' + INK + ' stroke-width="0.6"/>' +
      t(285, 24, "cold surface", "bề mặt lạnh") +
      balls(edge.map(function (p) { return [p[0] - 7, p[1] + 6]; }), 5.5, P) + balls(gas, 5.5, P) +
      gas.map(function (p, i) { var a = i * 1.7; return arrow(p[0] + 7 * Math.cos(a), p[1] + 7 * Math.sin(a), p[0] + 16 * Math.cos(a), p[1] + 16 * Math.sin(a)); }).join("") +
      lab(250, 79, 250, 130, "slow down and gather as a liquid", "chậm lại, tụ thành chất lỏng", "end") +
      t(20, 12, "gas particles", "hạt khí", "start"));
  })();

  var figFreeze = (function () {
    var liq = [];
    for (var j = 0; j < 4; j++) for (var i = 0; i < 7; i++) liq.push([32 + i * 14 + ((i * 7 + j * 3) % 5) - 2, 92 - j * 13 + ((i * 3 + j) % 4) - 2]);
    return svg("0 0 300 125",
      rect(20, 30, 115, 72, GLASS) + rect(165, 30, 115, 72, GLASS) + balls(liq, 6, P) + grid(181, 53, 7, 4, 14, 6.5, P) +
      arrow(140, 66, 160, 66) + t(150, 22, "cooling", "làm lạnh") +
      t(77, 116, "liquid: particles move", "chất lỏng: hạt di chuyển") + t(222, 116, "solid: fixed pattern", "chất rắn: xếp cố định"));
  })();

  var figEnergy = svg("0 0 360 112",
    t(180, 12, "energy transferred TO the particles (heating)", "năng lượng truyền VÀO các hạt (đun nóng)", "middle", ' font-weight="bold"') +
    rect(10, 42, 80, 28, "#eef3fb", ' rx="6"') + rect(140, 42, 80, 28, "#eef3fb", ' rx="6"') + rect(270, 42, 80, 28, "#eef3fb", ' rx="6"') +
    t(50, 60, "solid", "chất rắn") + t(180, 60, "liquid", "chất lỏng") + t(310, 60, "gas", "chất khí") +
    arrow(92, 36, 138, 36) + t(115, 30, "melting", "nóng chảy", "middle", ' font-size="9"') +
    arrow(222, 36, 268, 36) + t(245, 30, "boiling", "sôi", "middle", ' font-size="9"') +
    arrow(138, 78, 92, 78) + t(115, 90, "freezing", "đông đặc", "middle", ' font-size="9"') +
    arrow(268, 78, 222, 78) + t(245, 90, "condensing", "ngưng tụ", "middle", ' font-size="9"') +
    t(180, 106, "energy transferred FROM the particles (cooling)", "năng lượng truyền RA khỏi các hạt (làm lạnh)", "middle", ' font-weight="bold"'));

  // ---------- 2.4 ----------
  var figWaterCycle = (function () {
    var rain = "", trees = "";
    for (var i = 0; i < 6; i++) rain += '<line x1="' + (74 + i * 7) + '" y1="38" x2="' + (70 + i * 7) + '" y2="58" stroke="' + N + '" stroke-width="1" stroke-dasharray="3 2"/>';
    [[150, 128], [160, 132], [170, 136], [178, 128]].forEach(function (p) {
      trees += '<path d="M' + p[0] + ' ' + (p[1] - 14) + ' L' + (p[0] - 5) + ' ' + p[1] + ' L' + (p[0] + 5) + ' ' + p[1] + ' Z" fill="#3f8f3f"/>';
    });
    var cloud = function (x, y) { return '<g fill="#b9d3ea" ' + INK + ' stroke-width="0.5">' + '<ellipse cx="' + x + '" cy="' + y + '" rx="26" ry="12"/><ellipse cx="' + (x - 12) + '" cy="' + (y - 7) + '" rx="13" ry="10"/><ellipse cx="' + (x + 10) + '" cy="' + (y - 9) + '" rx="14" ry="11"/></g>'; };
    return svg("0 0 380 222",
      '<path d="M0 190 L380 190 L380 214 L0 214 Z" fill="#d8c3a5"/>' +
      '<path d="M215 150 L380 150 L380 190 L195 190 Z" fill="#8fc9ef"/>' +
      '<path d="M0 150 L60 72 L95 110 L120 82 L160 130 L215 150 L195 190 L0 190 Z" fill="#b8d98a" ' + INK + ' stroke-width="0.5"/>' +
      '<path d="M60 72 L52 82 L68 82 Z M120 82 L113 91 L127 91 Z" fill="#ffffff"/>' +
      '<circle cx="352" cy="24" r="14" fill="#ffcc33"/>' + trees + cloud(90, 28) + cloud(262, 50) + rain +
      arrow(330, 146, 290, 66) + arrow(176, 112, 238, 68) + arrow(232, 44, 122, 26) +
      arrow(100, 120, 196, 150) + arrow(40, 198, 225, 198, ' stroke-dasharray="4 3"') +
      t(262, 30, "condensation", "ngưng tụ") + t(2, 64, "precipitation", "giáng thủy", "start") +
      t(320, 104, "evaporation", "bay hơi", "start") + t(214, 108, "transpiration", "thoát hơi nước", "start") +
      t(300, 176, "ocean", "đại dương") + t(110, 170, "surface run-off", "dòng chảy mặt") +
      t(110, 211, "groundwater flow", "dòng nước ngầm") + lab(122, 86, 142, 62, "snow and ice", "tuyết và băng") +
      t(178, 22, "clouds move", "mây di chuyển", "middle", ' font-size="8"'));
  })();

  // ---------- 2.5 ----------
  var figSilver = svg("0 0 240 70",
    grid(16, 14, 8, 3, 16, 8, "#d0d0d0") + lab(136, 30, 160, 30, "silver atom", "nguyên tử bạc"));

  var figAtoms = (function () {
    var ring = [];
    for (var k = 0; k < 8; k++) ring.push([330 + 18 * Math.cos(k * Math.PI / 4), 48 + 18 * Math.sin(k * Math.PI / 4)]);
    return svg("0 0 380 112",
      balls([[22, 40], [62, 28], [46, 70]], 7, "#4caf50") + grid(116, 26, 4, 4, 12, 6, "#f2c230") +
      balls([[205, 40], [217, 40], [232, 70], [244, 70], [250, 28], [262, 28]], 6, O) + balls(ring, 6, S) +
      t(45, 94, "neon", "neon", "middle", ' font-weight="bold"') + t(45, 106, "atoms apart", "nguyên tử tách rời", "middle", ' font-size="9"') +
      t(134, 94, "gold", "vàng", "middle", ' font-weight="bold"') + t(134, 106, "packed closely", "xếp khít nhau", "middle", ' font-size="9"') +
      t(235, 94, "oxygen", "oxygen", "middle", ' font-weight="bold"') + t(235, 106, "pairs of atoms", "từng cặp nguyên tử", "middle", ' font-size="9"') +
      t(330, 94, "sulfur", "lưu huỳnh", "middle", ' font-weight="bold"') + t(330, 106, "rings of 8 atoms", "vòng 8 nguyên tử", "middle", ' font-size="9"'));
  })();

  var figTable = (function () {
    var rows = [["H", "", "", "", "", "", "", "He"], ["Li", "Be", "B", "C", "N", "O", "F", "Ne"],
      ["Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar"], ["K", "Ca"]];
    var metals = ["Li", "Be", "Na", "Mg", "Al", "K", "Ca"], s = "";
    rows.forEach(function (r, j) {
      r.forEach(function (e, i) {
        if (!e) return;
        var x = 70 + i * 40, y = 30 + j * 30;
        s += rect(x, y, 38, 26, metals.indexOf(e) >= 0 ? "#fde68a" : "#bfdbfe", ' stroke-width="0.6"') +
          '<text x="' + (x + 19) + '" y="' + (y + 17) + '" text-anchor="middle" fill="#1a1a1a" font-size="12" data-vi="' + e + '">' + e + '</text>';
      });
    });
    return svg("-40 0 440 172", s +
      arrow(209, 24, 209, 58) + t(209, 18, "a group (column)", "một nhóm (cột)") +
      t(64, 79, "a period (row) →", "một chu kì (hàng) →", "end") +
      rect(70, 156, 12, 10, "#fde68a", ' stroke-width="0.5"') + t(86, 165, "metals", "kim loại", "start") +
      rect(150, 156, 12, 10, "#bfdbfe", ' stroke-width="0.5"') + t(166, 165, "non-metals", "phi kim", "start"));
  })();

  // ---------- 2.6 ----------
  var figSalt = svg("0 0 330 112",
    '<path d="M20 52 L60 42 L74 62 L66 84 L26 86 Z" fill="#c8c8c8" ' + INK + ' stroke-width="0.8"/>' +
    t(95, 68, "+", "+", "middle", ' font-size="18"') +
    '<path d="M137 22 L153 22 L153 44 L172 86 L118 86 L137 44 Z" fill="#e5ef9a" ' + INK + ' stroke-width="0.8"/>' +
    arrow(186, 62, 220, 62) +
    rect(246, 38, 34, 48, "#f7f7f7", ' rx="4"') + rect(249, 26, 28, 12, "#bbbbbb", ' rx="5"') +
    t(45, 100, "sodium", "sodium (natri)", "middle", ' font-weight="bold"') + t(45, 110, "an element", "một nguyên tố", "middle", ' font-size="9"') +
    t(145, 100, "chlorine", "chlorine (clo)", "middle", ' font-weight="bold"') + t(145, 110, "an element", "một nguyên tố", "middle", ' font-size="9"') +
    t(263, 100, "sodium chloride", "sodium chloride (muối ăn)", "middle", ' font-weight="bold"') + t(263, 110, "a compound", "một hợp chất", "middle", ' font-size="9"'));

  var figCO = svg("0 0 300 82",
    ball(30, 32, 12, O) + ball(54, 32, 12, C) + ball(78, 32, 12, O) + sym(30, 32, "O") + sym(54, 32, "C") + sym(78, 32, "O") +
    ball(200, 32, 12, C) + ball(224, 32, 12, O) + sym(200, 32, "C") + sym(224, 32, "O") +
    t(54, 62, "carbon dioxide", "carbon dioxide", "middle", ' font-weight="bold"') + t(54, 74, "1 carbon + 2 oxygen atoms", "1 carbon + 2 nguyên tử oxygen", "middle", ' font-size="9"') +
    t(212, 62, "carbon monoxide", "carbon monoxide", "middle", ' font-weight="bold"') + t(212, 74, "1 carbon + 1 oxygen atom", "1 carbon + 1 nguyên tử oxygen", "middle", ' font-size="9"'));

  var figMolecules = svg("0 0 380 104",
    ball(22, 40, 10, O) + ball(42, 40, 10, C) + ball(62, 40, 10, O) + sym(22, 40, "O") + sym(42, 40, "C") + sym(62, 40, "O") +
    ball(118, 40, 10, H) + ball(138, 40, 10, O) + ball(158, 40, 10, H) + sym(118, 40, "H", "#333") + sym(138, 40, "O") + sym(158, 40, "H", "#333") +
    ball(220, 40, 10, O) + ball(240, 40, 10, O) + sym(220, 40, "O") + sym(240, 40, "O") +
    ball(318, 22, 9, H) + ball(342, 22, 9, H) + ball(318, 58, 9, H) + ball(342, 58, 9, H) + ball(330, 40, 10, C) +
    sym(318, 22, "H", "#333") + sym(342, 22, "H", "#333") + sym(318, 58, "H", "#333") + sym(342, 58, "H", "#333") + sym(330, 40, "C") +
    t(42, 82, "carbon dioxide, CO₂", "carbon dioxide, CO₂", "middle", ' font-size="9"') + t(42, 95, "compound", "hợp chất", "middle", ' font-weight="bold" font-size="9"') +
    t(138, 82, "water, H₂O", "nước, H₂O", "middle", ' font-size="9"') + t(138, 95, "compound", "hợp chất", "middle", ' font-weight="bold" font-size="9"') +
    t(230, 82, "oxygen, O₂", "oxygen, O₂", "middle", ' font-size="9"') + t(230, 95, "element", "nguyên tố", "middle", ' font-weight="bold" font-size="9"') +
    t(330, 82, "methane, CH₄", "methane, CH₄", "middle", ' font-size="9"') + t(330, 95, "compound", "hợp chất", "middle", ' font-weight="bold" font-size="9"'));

  var figFormula = svg("-35 0 345 112",
    t(150, 62, "CaCO₃", "CaCO₃", "middle", ' font-size="34" font-weight="bold"') +
    lab(115, 34, 70, 16, "Ca = 1 calcium atom", "Ca = 1 nguyên tử calcium", "end") +
    lab(147, 34, 190, 14, "C = 1 carbon atom", "C = 1 nguyên tử carbon", "start") +
    lab(188, 66, 214, 92, "O₃ = 3 oxygen atoms", "O₃ = 3 nguyên tử oxygen", "start") +
    t(80, 100, "no small number = one atom", "không có số nhỏ = một nguyên tử"));

  // ---------- 2.7 ----------
  var figIronSulfur = svg("0 0 330 112",
    balls([[30, 40], [72, 30], [52, 76], [98, 64]], 7, S) + balls([[60, 48], [26, 90], [92, 92], [108, 36]], 7, FE) +
    arrow(125, 60, 178, 60) + t(151, 52, "heat", "đun nóng") +
    balls([[214, 36], [262, 62], [210, 84], [292, 30]], 7, FE) + balls([[228, 36], [276, 62], [224, 84], [306, 30]], 7, S) +
    lab(30, 32, 30, 14, "sulfur atom", "nguyên tử lưu huỳnh", "above") + lab(72, 22, 88, 14, "iron atom", "nguyên tử sắt", "start") +
    t(65, 108, "mixture: atoms not joined", "hỗn hợp: nguyên tử không liên kết") +
    t(258, 108, "iron sulfide: atoms bonded", "iron sulfide: nguyên tử liên kết"));

  var figAirPie = (function () {
    var cx = 75, cy = 75, r = 60;
    var pt = function (deg, R) { var a = deg * Math.PI / 180; return [(cx + R * Math.sin(a)).toFixed(1), (cy - R * Math.cos(a)).toFixed(1)]; };
    var slice = function (a1, a2, fill) {
      var p1 = pt(a1, r), p2 = pt(a2, r);
      return '<path d="M' + cx + ' ' + cy + ' L' + p1[0] + ' ' + p1[1] + ' A' + r + ' ' + r + ' 0 ' + (a2 - a1 > 180 ? 1 : 0) + ' 1 ' + p2[0] + ' ' + p2[1] + ' Z" fill="' + fill + '" ' + INK + ' stroke-width="0.6"/>';
    };
    var po = pt(38, 38), pa = pt(77, 58), pn = pt(160, 40);
    return svg("0 0 300 140",
      slice(0, 75.6, O) + slice(75.6, 79.2, "#4caf50") + slice(79.2, 360, N) +
      lab(po[0], po[1], 150, 30, "21% oxygen", "21% oxygen") +
      lab(pa[0], pa[1], 150, 68, "1% carbon dioxide, argon,", "1% carbon dioxide, argon,") +
      t(153, 82, "water vapour and other gases", "hơi nước và các khí khác", "start") +
      lab(pn[0], pn[1], 150, 120, "78% nitrogen", "78% nitrogen (nitơ)"));
  })();

  var figAir = (function () {
    var mol = function (x, y, kind) {
      if (kind === "N") return ball(x, y, 4.5, N) + ball(x + 8, y, 4.5, N);
      if (kind === "O") return ball(x, y, 4.5, O) + ball(x + 8, y, 4.5, O);
      if (kind === "C") return ball(x, y, 4.5, O) + ball(x + 8, y, 4.5, C) + ball(x + 16, y, 4.5, O);
      return ball(x, y, 4, H) + ball(x + 7, y, 4.5, O) + ball(x + 14, y, 4, H);
    };
    var spots = [[150, 18, "N"], [190, 26, "O"], [228, 16, "N"], [268, 30, "N"], [308, 20, "N"], [340, 34, "O"],
      [160, 50, "N"], [200, 58, "N"], [240, 48, "W"], [282, 60, "N"], [322, 54, "N"], [148, 84, "O"], [186, 92, "N"],
      [226, 80, "N"], [262, 94, "C"], [304, 86, "N"], [342, 98, "O"], [160, 116, "N"], [204, 120, "N"], [246, 112, "N"],
      [292, 118, "W"], [330, 122, "N"]];
    return svg("0 0 370 135",
      mol(14, 18, "C") + mol(18, 50, "N") + mol(18, 82, "O") + mol(14, 114, "W") +
      t(42, 21, "carbon dioxide", "carbon dioxide", "start") + t(42, 53, "nitrogen", "nitrogen (nitơ)", "start") +
      t(42, 85, "oxygen", "oxygen", "start") + t(42, 117, "water", "nước", "start") +
      '<line x1="130" y1="6" x2="130" y2="130" ' + INK + ' stroke-width="0.4" stroke-dasharray="2 3"/>' +
      spots.map(function (s) { return mol(s[0], s[1], s[2]); }).join(""));
  })();

  var figEvaporate = svg("0 0 345 192",
    rect(30, 176, 170, 7, "#7da36a") +
    '<path d="M60 100 L45 176 M140 100 L155 176 M55 100 L145 100" fill="none" ' + INK + ' stroke-width="2"/>' +
    '<path d="M62 98 L138 98" stroke="#d9a066" stroke-width="3"/>' +
    '<path d="M66 78 Q100 112 134 78 Z" fill="#f7f7f7" ' + INK + ' stroke-width="0.9"/>' +
    '<path d="M74 84 Q100 104 126 84 Z" fill="' + WATER + '"/>' +
    '<path d="M92 72 Q87 64 92 56 M104 72 Q99 62 104 52" fill="none" stroke="#aaaaaa" stroke-width="1.5"/>' +
    bunsen(100, 108) +
    '<path d="M190 46 L132 80 M194 52 L134 84" fill="none" ' + INK + ' stroke-width="1.6"/>' +
    lab(170, 58, 210, 30, "tongs", "kẹp gắp") +
    lab(130, 84, 210, 52, "evaporating basin", "bát sứ (bát bay hơi)") +
    lab(118, 90, 210, 74, "water", "nước") +
    lab(138, 98, 210, 98, "pipe-clay triangle", "tam giác sứ") +
    lab(152, 160, 210, 140, "tripod", "kiềng ba chân") +
    lab(105, 150, 210, 168, "Bunsen burner", "đèn Bunsen"));

  var S2 = {};
  // Each part: its heading, ONE 💡 key idea, then short points (one fact each); ==…== marks the words to remember.

  // ======================= 2.1 Solids, liquids and gases =======================
  S2["2.1"] = {
    defs: {
      "matter": { en: "everything you can see and feel; everything that takes up space", vi: "mọi thứ em có thể nhìn thấy và cảm nhận; mọi thứ chiếm chỗ trong không gian" },
      "states of matter": { en: "the three groups that matter is sorted into: solid, liquid and gas", vi: "ba nhóm mà chất được chia ra: rắn, lỏng và khí" },
      "property": { en: "a way a material behaves or what it is like (many: properties)", vi: "cách một chất biểu hiện hay đặc điểm của nó (số nhiều: properties)" },
      "volume": { en: "the amount of space something takes up", vi: "lượng không gian mà một vật chiếm chỗ" },
      "compressed": { en: "squashed into a smaller space", vi: "bị ép lại cho chiếm ít chỗ hơn" },
      "pour": { en: "to make something flow out of a container in a stream", vi: "làm cho một chất chảy ra khỏi vật chứa thành dòng" },
      "flow": { en: "to move along smoothly, like water in a river; liquids and gases can flow", vi: "di chuyển liên tục, như nước trong dòng sông; chất lỏng và chất khí chảy được" },
      "hypothesis": { en: "a suggested explanation for something you observe; it can be tested by investigations", vi: "một lời giải thích được đề xuất cho điều em quan sát; có thể kiểm tra bằng thí nghiệm" },
      "theory": { en: "an explanation that has been tested and widely accepted as valid by other scientists", vi: "một lời giải thích đã được kiểm tra và được nhiều nhà khoa học công nhận là đúng" },
      "particle": { en: "a tiny portion of matter, much too small to see; all matter is made of particles", vi: "một phần rất nhỏ của chất, quá nhỏ để nhìn thấy; mọi chất đều được tạo nên từ các hạt" },
      "vibrate": { en: "to make small movements back and forth while staying in the same place", vi: "chuyển động qua lại rất nhẹ nhưng vẫn ở nguyên một chỗ" },
      "vacuum": { en: "a space with no particles at all: it contains nothing", vi: "khoảng không hoàn toàn không có hạt nào: không chứa gì cả" }
    },
    blocks: [
      { h: { en: "Looking at states of matter", vi: "Tìm hiểu các thể của chất" } },
      { key: { en: "Everything you can see and feel is **matter**. It comes in three **states of matter**: ==solid, liquid and gas==.",
               vi: "Mọi thứ em nhìn thấy và cảm nhận được là **chất (matter)**. Chất có ba **thể (states of matter)**: ==rắn, lỏng và khí==." }, ideas: [0] },
      { pts: [
        { en: "Each state behaves in its own way. The ways it behaves are its properties (one **property**).",
          vi: "Mỗi thể có cách biểu hiện riêng. Những cách biểu hiện đó là các tính chất của nó (một **tính chất (property)**)." },
        { en: "Warm-up: name two solids, two liquids and two gases, and say how you know – e.g. tap water is a liquid because you can pour it.",
          vi: "Khởi động: kể tên hai chất rắn, hai chất lỏng, hai chất khí và nói vì sao em biết – ví dụ nước máy là chất lỏng vì rót được." }
      ], ideas: [0] },
      { vz: 0 },
      { pts: [
        { en: "Solids keep the same shape.",
          vi: "Chất rắn giữ nguyên hình dạng." },
        { en: "They take up the same amount of space: their **volume** stays the same.",
          vi: "Chúng chiếm một lượng chỗ không đổi: **thể tích (volume)** của chúng giữ nguyên." },
        { en: "A solid ==cannot be **compressed** (squashed) or **poured**==. Push a brick as hard as you like – it stays the same.",
          vi: "Chất rắn ==không thể **bị nén (compressed)** hay **rót (pour)**==. Em ấn viên gạch mạnh đến đâu nó vẫn như cũ." }
      ], ideas: [1] },
      { pts: [
        { en: "Liquids take the shape of whatever container they are in.",
          vi: "Chất lỏng có hình dạng của vật chứa đựng nó." },
        { en: "They can be poured, but they cannot be compressed.",
          vi: "Chất lỏng rót được nhưng không nén được." },
        { en: "Pour the same water into a measuring cylinder, a dish or a beaker: ==its volume does not change==.",
          vi: "Rót cùng một lượng nước vào ống đong, đĩa hay cốc: ==thể tích của nó không đổi==." }
      ], ideas: [2] },
      { fig: { svg: figContainers, caption: { en: "Different shapes, the same volume of liquid", vi: "Hình dạng khác nhau, cùng một thể tích chất lỏng" } } },
      { pts: [
        { en: "Gases **flow**, just like liquids, and spread to fill any closed container.",
          vi: "Chất khí **chảy (flow)** được giống chất lỏng, và lan ra lấp đầy mọi vật chứa kín." },
        { en: "Gases are ==very easy to compress==, so their volume can change.",
          vi: "Chất khí ==rất dễ nén==, nên thể tích của chúng có thể thay đổi." },
        { en: "Gases weigh very little. You rarely see or feel them, but you can smell some and feel air moving on your face.",
          vi: "Chất khí rất nhẹ. Em hiếm khi nhìn thấy hay cảm nhận được chúng, nhưng có thể ngửi thấy một số khí và cảm thấy gió lướt trên mặt." }
      ], ideas: [3] },
      { q: [
        { en: "What are the three states of matter?", vi: "Ba thể của chất là gì?" },
        { en: "Which state of matter is easy to compress?", vi: "Thể nào của chất dễ bị nén?" },
        { en: "Which state of matter cannot be poured?", vi: "Thể nào của chất không rót được?" },
        { en: "List the properties of solids.", vi: "Liệt kê các tính chất của chất rắn." },
        { en: "Give one property of liquids that solids do not have.", vi: "Nêu một tính chất chất lỏng có mà chất rắn không có." },
        { en: "Give one property that gases share with liquids.", vi: "Nêu một tính chất chất khí giống chất lỏng." },
        { en: "Give one property of gases that neither solids nor liquids have.", vi: "Nêu một tính chất của chất khí mà cả chất rắn lẫn chất lỏng đều không có." }
      ] },

      { h: { en: "Scientists look at what matter does", vi: "Các nhà khoa học quan sát cách chất biểu hiện" } },
      { key: { en: "Scientists suggest a **hypothesis** to explain what they see; once tested and widely accepted, it becomes a **theory**.",
               vi: "Nhà khoa học đưa ra **giả thuyết (hypothesis)** để giải thích điều họ thấy; khi đã được kiểm tra và công nhận rộng rãi, nó thành **lý thuyết (theory)**." }, ideas: [4] },
      { pts: [
        { en: "Things to explain: you can smell food cooking in another room; some substances get bigger when heated.",
          vi: "Những điều cần giải thích: em ngửi thấy mùi nấu ăn từ phòng khác; một số chất to ra khi bị đun nóng." },
        { en: "Liquids such as water turn into a gas when heated, and into a solid when cooled.",
          vi: "Chất lỏng như nước biến thành khí khi đun nóng, và thành chất rắn khi làm lạnh." },
        { en: "A hypothesis is a suggested explanation; ==more investigations test it==.",
          vi: "Giả thuyết là một lời giải thích được đề xuất; ==các thí nghiệm tiếp theo sẽ kiểm tra nó==." },
        { en: "When other scientists have tested it and accept it as valid, it is called a theory.",
          vi: "Khi các nhà khoa học khác đã kiểm tra và công nhận là đúng, nó được gọi là lý thuyết." }
      ], ideas: [4] },
      { fig: { svg: figHypothesis, wide: true, caption: { en: "From observation to theory", vi: "Từ quan sát đến lý thuyết" } } },

      { h: { en: "Particle theory", vi: "Thuyết hạt" } },
      { key: { en: "All matter is made of tiny **particles**, far too small to see, ==arranged differently in solids, liquids and gases==.",
               vi: "Mọi chất đều gồm những **hạt (particle)** rất nhỏ, không thể nhìn thấy, ==sắp xếp khác nhau trong chất rắn, lỏng và khí==." }, ideas: [5] },
      { pts: [
        { en: "The best theory for how matter behaves uses particles: tiny portions of matter.",
          vi: "Lý thuyết tốt nhất giải thích cách chất biểu hiện dựa trên các hạt: những phần rất nhỏ của chất." }
      ], ideas: [5] },
      { pts: [
        { en: "Solid: particles in a fixed pattern, tightly packed and held together strongly – so a solid has a fixed shape.",
          vi: "Chất rắn: các hạt xếp theo trật tự cố định, khít nhau và liên kết chặt – nên chất rắn có hình dạng cố định." },
        { en: "They can only **vibrate** (make small movements), ==staying in the same place==.",
          vi: "Chúng chỉ có thể **dao động (vibrate)** (chuyển động nhẹ), ==vẫn ở nguyên chỗ==." }
      ], ideas: [6] },
      { pts: [
        { en: "Liquid: particles touch and are held together weakly; they can move past one another, so a liquid can change shape.",
          vi: "Chất lỏng: các hạt chạm nhau và liên kết yếu; chúng có thể trượt qua nhau, nên chất lỏng thay đổi được hình dạng." },
        { en: "Gas: particles do not touch and are ==a long way apart==.",
          vi: "Chất khí: các hạt không chạm nhau và ==ở cách xa nhau==." },
        { en: "Gas particles spread out by themselves to fill the space and move about freely, so a gas can change shape.",
          vi: "Hạt khí tự lan ra lấp đầy chỗ trống và chuyển động tự do, nên chất khí thay đổi được hình dạng." }
      ], ideas: [7] },
      { fig: { svg: figParticles, wide: true, caption: { en: "How the particles are arranged in a solid, a liquid and a gas", vi: "Cách sắp xếp các hạt trong chất rắn, chất lỏng và chất khí" } } },

      { h: { en: "Modelling the particles in solids, liquids and gases", vi: "Mô hình hoá các hạt trong chất rắn, lỏng và khí" } },
      { key: { en: "Act as particles to model the three states – then judge ==the model's strengths and weaknesses==.",
               vi: "Đóng vai các hạt để mô phỏng ba thể – rồi đánh giá ==điểm mạnh và điểm yếu của mô hình==." }, ideas: [8] },
      { pts: [
        { en: "In a small group, stand like the particles in a solid, then a liquid, then a gas.",
          vi: "Theo nhóm nhỏ, đứng xếp như các hạt trong chất rắn, rồi chất lỏng, rồi chất khí." },
        { en: "Check yourselves: were you in regular rows? Touching the people around you? Able to change position?",
          vi: "Tự kiểm tra: các em có xếp thành hàng đều không? Có chạm người bên cạnh không? Có đổi chỗ được không?" }
      ], ideas: [8] },
      { q: [
        { en: "With a partner, describe how the particles are arranged in each of the three states.",
          vi: "Cùng bạn, mô tả cách các hạt sắp xếp trong mỗi thể." },
        { en: "Complete: In solids the particles are arranged … In liquids … In gases …",
          vi: "Hoàn thành: Trong chất rắn, các hạt sắp xếp … Trong chất lỏng … Trong chất khí …" },
        { en: "How good a model of particle theory was your group, for each state?",
          vi: "Nhóm em đã mô phỏng thuyết hạt tốt đến mức nào, với từng thể?" }
      ] },

      { h: { en: "Explaining the properties", vi: "Giải thích các tính chất" } },
      { key: { en: "Matter can flow only if its particles can move past each other, and can change volume only if they can ==spread out or move closer==.",
               vi: "Chất chỉ chảy được nếu các hạt có thể trượt qua nhau, và chỉ đổi thể tích nếu các hạt có thể ==tản ra hoặc lại gần nhau==." }, ideas: [9] },
      { pts: [
        { en: "Solid: particles very close together, so it is hard to make the volume smaller.",
          vi: "Chất rắn: các hạt rất sát nhau, nên khó làm thể tích nhỏ lại." },
        { en: "Attractive forces hold them so they cannot move around, only vibrate: a fixed shape, and ==it cannot flow==.",
          vi: "Lực hút giữ chúng lại nên chúng không di chuyển được, chỉ dao động: hình dạng cố định và ==không chảy được==." }
      ], ideas: [9] },
      { pts: [
        { en: "Liquid: particles very close and cannot be squashed, so the volume cannot change.",
          vi: "Chất lỏng: các hạt rất sát nhau và không ép lại được, nên thể tích không đổi." },
        { en: "The forces are ==weak enough to let particles move past each other, strong enough to hold them together==.",
          vi: "Lực hút ==đủ yếu để các hạt trượt qua nhau, đủ mạnh để giữ chúng gần nhau==." }
      ], ideas: [9] },
      { vz: 9 },
      { pts: [
        { en: "Gas: particles far apart, moving quickly in all directions.",
          vi: "Chất khí: các hạt ở xa nhau, chuyển động nhanh theo mọi hướng." },
        { en: "There are ==no attractive forces== between them, so a gas has no fixed shape or volume.",
          vi: "Giữa chúng ==không có lực hút==, nên chất khí không có hình dạng và thể tích cố định." },
        { en: "Squash a gas and its particles move closer together: it takes up less space.",
          vi: "Ép một chất khí thì các hạt của nó lại gần nhau hơn: nó chiếm ít chỗ hơn." },
        { en: "No particles? A space with no particles at all is a **vacuum** – it contains nothing.",
          vi: "Không có hạt nào? Khoảng không hoàn toàn không có hạt gọi là **chân không (vacuum)** – nó không chứa gì cả." }
      ], ideas: [10] },
      { fig: { svg: figFlow, wide: true, caption: { en: "Tip out a solid, a liquid and a gas", vi: "Đổ chất rắn, chất lỏng và chất khí ra ngoài" } } },

      { h: { en: "Think like a scientist: particle theory", vi: "Tư duy như nhà khoa học: thuyết hạt" } },
      { key: { en: "Particle theory grew out of observations – but ==some solids, like a sponge, can be compressed==.",
               vi: "Thuyết hạt ra đời từ các quan sát – nhưng ==một số chất rắn, như miếng bọt biển, lại nén được==." }, ideas: [11] },
      { pts: [
        { en: "Scientists watched how solids, liquids and gases behave and saw that most solids cannot be compressed.",
          vi: "Các nhà khoa học quan sát cách chất rắn, lỏng, khí biểu hiện và thấy phần lớn chất rắn không nén được." },
        { en: "Can you think of solids that break this rule? Think about a sponge or a marshmallow.",
          vi: "Em có nghĩ ra chất rắn nào không theo quy tắc này không? Hãy nghĩ đến miếng bọt biển hay kẹo dẻo marshmallow." },
        { en: "Activity: draw three big squares labelled solid, liquid and gas; draw the particles inside and write the properties around them.",
          vi: "Hoạt động: vẽ ba ô vuông lớn ghi rắn, lỏng, khí; vẽ các hạt bên trong và viết tính chất xung quanh." }
      ], ideas: [11] },
      { vz: 11 },
      { q: [
        { en: "Use particle theory to explain how a sponge can be a solid and still be compressed.",
          vi: "Dùng thuyết hạt giải thích vì sao miếng bọt biển là chất rắn mà vẫn nén được." },
        { en: "How well does particle theory explain the properties of solids, liquids and gases?",
          vi: "Thuyết hạt giải thích tính chất của chất rắn, lỏng và khí tốt đến mức nào?" },
        { en: "What are the strengths of particle theory? What are its weaknesses?",
          vi: "Thuyết hạt có những điểm mạnh nào? Những điểm yếu nào?" }
      ] }
    ]
  };

  // ======================= 2.2 Changes of state =======================
  S2["2.2"] = {
    defs: {
      "melt": { en: "to change from a solid into a liquid when heated", vi: "chuyển từ thể rắn sang thể lỏng khi được đun nóng" },
      "melting point": { en: "the temperature at which a solid melts; pure ice melts at 0 °C", vi: "nhiệt độ mà tại đó chất rắn nóng chảy; nước đá tinh khiết nóng chảy ở 0 °C" },
      "water vapour": { en: "water in the gas state; it is invisible", vi: "nước ở thể khí; không nhìn thấy được" },
      "evaporation": { en: "a liquid slowly changing into a gas, from its surface", vi: "chất lỏng dần chuyển thành chất khí, từ bề mặt của nó" },
      "boil": { en: "to change quickly from a liquid to a gas all through the liquid, at its boiling point", vi: "chuyển nhanh từ thể lỏng sang thể khí trong toàn bộ chất lỏng, ở nhiệt độ sôi" },
      "steam": { en: "water heated until it turns into a gas", vi: "nước được đun nóng đến mức biến thành khí" },
      "boiling point": { en: "the temperature at which a liquid boils; for water it is 100 °C", vi: "nhiệt độ mà tại đó chất lỏng sôi; với nước là 100 °C" },
      "condense": { en: "to change from a gas back into a liquid, for example on a cold surface", vi: "chuyển từ thể khí trở lại thể lỏng, ví dụ trên một bề mặt lạnh" },
      "condensation": { en: "the change from a gas to a liquid", vi: "sự chuyển từ thể khí sang thể lỏng" },
      "freeze": { en: "to change from a liquid into a solid when cooled", vi: "chuyển từ thể lỏng sang thể rắn khi bị làm lạnh" },
      "change of state": { en: "a change from one state of matter to another, such as melting or boiling", vi: "sự chuyển từ thể này sang thể khác của chất, như nóng chảy hay sôi" },
      "measuring cylinder": { en: "a tall glass or plastic tube with a scale, used to measure the volume of a liquid", vi: "ống thủy tinh hoặc nhựa cao có vạch chia, dùng để đo thể tích chất lỏng" },
      "meniscus": { en: "the curve at the top of a liquid in a narrow tube; read the volume at its bottom", vi: "chỗ cong ở mặt trên chất lỏng trong ống hẹp; đọc thể tích ở đáy chỗ cong" },
      "thermometer": { en: "an instrument for measuring temperature", vi: "dụng cụ đo nhiệt độ" }
    },
    blocks: [
      { h: { en: "Changing state", vi: "Sự chuyển thể" } },
      { key: { en: "Heating or cooling can turn a substance from one state into another: a **change of state**.",
               vi: "Đun nóng hay làm lạnh có thể làm một chất chuyển từ thể này sang thể khác: **sự chuyển thể (change of state)**." }, ideas: [3] },
      { pts: [
        { en: "Warm-up: with a partner, draw the particles in a solid, a liquid and a gas.",
          vi: "Khởi động: cùng bạn vẽ các hạt trong chất rắn, chất lỏng và chất khí." },
        { en: "Leave ice somewhere warm and it **melts** into liquid water.",
          vi: "Để nước đá ở chỗ ấm, nó **nóng chảy (melt)** thành nước lỏng." },
        { en: "Each solid melts at its own temperature: its **melting point**.",
          vi: "Mỗi chất rắn nóng chảy ở một nhiệt độ riêng: **nhiệt độ nóng chảy (melting point)** của nó." }
      ], ideas: [0] },
      { pts: [
        { en: "Water on the ground slowly disappears: it changes into **water vapour**, a gas you cannot see.",
          vi: "Nước trên mặt đất dần biến mất: nó chuyển thành **hơi nước (water vapour)**, một chất khí không nhìn thấy." },
        { en: "This is **evaporation**. ==The warmer the water, the faster it evaporates==.",
          vi: "Đó là **sự bay hơi (evaporation)**. ==Nước càng ấm thì bay hơi càng nhanh==." }
      ], ideas: [1] },
      { vz: 1 },
      { pts: [
        { en: "Heat water until it reaches 100 °C and it will **boil**: all of it quickly changes to a gas.",
          vi: "Đun nước tới 100 °C thì nó sẽ **sôi (boil)**: toàn bộ nước nhanh chóng chuyển thành khí." },
        { en: "**Steam** is water heated until it becomes a gas. ==100 °C is the **boiling point** of water==.",
          vi: "**Hơi nước nóng (steam)** là nước được đun đến khi thành khí. ==100 °C là **nhiệt độ sôi (boiling point)** của nước==." }
      ], ideas: [2] },
      { pts: [
        { en: "When water vapour or steam touches something cold, it **condenses** back into liquid water: this is **condensation**.",
          vi: "Khi hơi nước chạm vào vật lạnh, nó **ngưng tụ (condense)** lại thành nước lỏng: đó là **sự ngưng tụ (condensation)**." },
        { en: "Put liquid water in a freezer and it **freezes** into ice.",
          vi: "Cho nước lỏng vào ngăn đá, nó **đông đặc (freeze)** thành nước đá." },
        { en: "Melting, evaporating, boiling, condensing and freezing are all ==changes of state==.",
          vi: "Nóng chảy, bay hơi, sôi, ngưng tụ và đông đặc đều là ==sự chuyển thể==." }
      ], ideas: [3] },
      { fig: { svg: figStates, wide: true, caption: { en: "Changes of state of water", vi: "Sự chuyển thể của nước" } } },

      { h: { en: "Activity: Which change of state?", vi: "Hoạt động: Sự chuyển thể nào?" } },
      { key: { en: "Every change of state goes ==from one state to another== – 'freeze' means liquid to solid.",
               vi: "Mỗi sự chuyển thể đi ==từ thể này sang thể khác== – “đông đặc” là từ lỏng sang rắn." }, ideas: [4] },
      { pts: [
        { en: "In pairs, make nine cards: melt, freeze, condense, boil, liquid, gas, solid, from, to.",
          vi: "Theo cặp, làm chín tấm thẻ: melt, freeze, condense, boil, liquid, gas, solid, from, to." },
        { en: "One partner holds up a change of state card; the other picks the cards that show it. Then swap.",
          vi: "Một bạn giơ thẻ sự chuyển thể; bạn kia chọn các thẻ diễn tả nó. Rồi đổi vai." },
        { en: "Check: melt = solid to liquid; boil = liquid to gas; condense = gas to liquid; freeze = liquid to solid.",
          vi: "Đáp án: nóng chảy = rắn sang lỏng; sôi = lỏng sang khí; ngưng tụ = khí sang lỏng; đông đặc = lỏng sang rắn." }
      ], ideas: [4] },

      { h: { en: "Measuring", vi: "Đo đạc" } },
      { key: { en: "To read a scale accurately, ==keep your eye level== with the liquid you are reading.",
               vi: "Muốn đọc vạch chia chính xác, ==đặt mắt ngang== với mặt chất lỏng cần đọc." }, ideas: [5, 6] },
      { pts: [
        { en: "Measure the volume of a liquid with a **measuring cylinder**.",
          vi: "Đo thể tích chất lỏng bằng **ống đong (measuring cylinder)**." },
        { en: "The liquid's surface curves at the top; this curve is the **meniscus**.",
          vi: "Mặt chất lỏng cong ở phía trên; chỗ cong đó là **mặt khum (meniscus)**." },
        { en: "Read the volume at ==the bottom of the meniscus==, with your eye level with it.",
          vi: "Đọc thể tích ở ==đáy của mặt khum==, mắt đặt ngang với nó." }
      ], ideas: [5] },
      { fig: { svg: figMeniscus, photo: {"src": "img/s7/p2-cylinder.webp", "w": 800, "h": 889, "by": "Leandro Maranghetti Lourenço", "lic": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Menisco_18mL-2.jpg", "labels": [{"en": "meniscus", "vi": "mặt khum", "at": [62, 66.5], "to": [80, 55]}, {"en": "read here", "vi": "đọc ở đây", "at": [50, 69.5], "to": [80, 80]}, {"en": "scale (ml)", "vi": "thang chia (ml)", "at": [39, 40], "to": [17, 33]}, {"en": "water", "vi": "nước", "at": [50, 88], "to": [18, 88]}]}, caption: { en: "Reading a measuring cylinder", vi: "Đọc ống đong" } } },
      { pts: [
        { en: "Measure temperature with a **thermometer**.",
          vi: "Đo nhiệt độ bằng **nhiệt kế (thermometer)**." },
        { en: "As the liquid inside gets hotter it expands and rises up the tube; read the temperature on the scale.",
          vi: "Khi nóng lên, chất lỏng bên trong nở ra và dâng lên trong ống; đọc nhiệt độ trên thang chia." },
        { en: "Keep your eye level with ==the top of the liquid==.",
          vi: "Đặt mắt ngang với ==đỉnh cột chất lỏng==." }
      ], ideas: [6] },
      { fig: { svg: figThermometer, photo: {"src": "img/s7/p2-thermometer.webp", "w": 800, "h": 967, "by": "Martinvl", "lic": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:CelsiusKelvinThermometer.jpg", "labels": [{"en": "top of the liquid", "vi": "đỉnh cột chất lỏng", "at": [44, 23.5], "to": [72, 13]}, {"en": "liquid rises when hot", "vi": "chất lỏng dâng lên khi nóng", "at": [44, 44], "to": [70, 38]}, {"en": "scale in °C", "vi": "thang chia độ (°C)", "at": [40.5, 55], "to": [20, 57]}, {"en": "bulb", "vi": "bầu nhiệt kế", "at": [44.5, 87], "to": [72, 87]}, {"en": "this is −10 °C", "vi": "đây là −10 °C", "at": [36, 69], "to": [70, 63]}]}, caption: { en: "A thermometer", vi: "Nhiệt kế" } } },
      { q: [
        { en: "The book shows three measuring cylinders, A, B and C, with scales up to 100 cm³. Read the volume of water in each.",
          vi: "Sách cho ba ống đong A, B, C có vạch chia đến 100 cm³. Đọc thể tích nước trong mỗi ống." },
        { en: "The book shows three thermometers, A, B and C, with scales from 0 to 50 °C. What temperature does each show?",
          vi: "Sách cho ba nhiệt kế A, B, C có thang chia từ 0 đến 50 °C. Mỗi nhiệt kế chỉ bao nhiêu độ?" }
      ] },

      { h: { en: "Measuring the temperature when you heat water", vi: "Đo nhiệt độ khi đun nước" } },
      { key: { en: "Heat water and ==measure its temperature every minute== until it boils – accurately and safely.",
               vi: "Đun nước và ==đo nhiệt độ mỗi phút== cho đến khi sôi – chính xác và an toàn." }, ideas: [7, 8] },
      { pts: [
        { en: "You need: beaker, Bunsen burner, clamp stand, gauze, measuring cylinder, thermometer and tripod.",
          vi: "Cần: cốc thí nghiệm, đèn Bunsen, giá kẹp, lưới tản nhiệt, ống đong, nhiệt kế và kiềng ba chân." },
        { en: "The picture also shows a boss on the clamp stand, a heat-proof mat and a stopwatch.",
          vi: "Hình còn có khớp nối trên giá kẹp, tấm lót chịu nhiệt và đồng hồ bấm giờ." },
        { en: "Safety: wear safety spectacles and ==take care with hot water==.",
          vi: "An toàn: đeo kính bảo hộ và ==cẩn thận với nước nóng==." },
        { en: "Work in groups of two or three; agree any other safety steps with your teacher before you start.",
          vi: "Làm theo nhóm hai hoặc ba; thống nhất các biện pháp an toàn khác với thầy cô trước khi bắt đầu." }
      ], ideas: [7] },
      { vz: 7 },
      { fig: { svg: figApparatus, photo: {"src": "img/s7/p2-heating.webp", "w": 525, "h": 868, "by": "NagayaS", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Laboratory_tripod_with_other_lab_equipments.jpg", "labels": [{"en": "beaker", "vi": "cốc thí nghiệm", "at": [34.5, 17], "to": [15, 10]}, {"en": "gauze", "vi": "lưới tản nhiệt", "at": [16, 36], "to": [16, 47]}, {"en": "tripod", "vi": "kiềng ba chân", "at": [28.5, 60], "to": [14, 66]}, {"en": "Bunsen burner", "vi": "đèn Bunsen", "at": [55, 69], "to": [78, 62]}]}, caption: { en: "Apparatus for heating water", vi: "Dụng cụ đun nước" } } },
      { pts: [
        { en: "1. Measure some water accurately into a beaker.",
          vi: "1. Đong chính xác một lượng nước vào cốc." },
        { en: "2. Clamp a thermometer with its bulb in the water, ==not touching the bottom== – you want the water's temperature, not the beaker's.",
          vi: "2. Kẹp nhiệt kế sao cho bầu nằm trong nước, ==không chạm đáy== – để đo nhiệt độ của nước chứ không phải của đáy cốc." },
        { en: "3–4. Measure the temperature and record it in a table: time in minutes (0, 1, 2, 3 …) and temperature in °C.",
          vi: "3–4. Đo nhiệt độ và ghi vào bảng: thời gian (phút) (0, 1, 2, 3 …) và nhiệt độ (°C)." },
        { en: "5–7. Heat the water, record the temperature every minute, and carry on until the water boils vigorously.",
          vi: "5–7. Đun nước, ghi nhiệt độ mỗi phút, và tiếp tục cho đến khi nước sôi mạnh." }
      ], ideas: [8] },
      { pts: [
        { en: "Plot a graph: time along the horizontal axis, temperature up the vertical axis.",
          vi: "Vẽ đồ thị: thời gian trên trục ngang, nhiệt độ trên trục đứng." },
        { en: "Describe it: how did the temperature change, how quickly, and did it rise by the same amount each minute?",
          vi: "Mô tả đồ thị: nhiệt độ thay đổi thế nào, nhanh hay chậm, và mỗi phút có tăng bằng nhau không?" }
      ], ideas: [9] },
      { fig: { svg: figGraph, caption: { en: "Drawing the graph (an example curve)", vi: "Vẽ đồ thị (một đường ví dụ)" } } },
      { q: [
        { en: "Describe your graph. Try: 'When we heated the water, the temperature …'; 'The longer we heated it, the … the temperature …'.",
          vi: "Mô tả đồ thị của em. Thử viết: “Khi đun nước, nhiệt độ …”; “Đun càng lâu thì nhiệt độ càng …”." },
        { en: "What happened to the temperature while the water was boiling? Why do you think this happened?",
          vi: "Nhiệt độ thay đổi thế nào khi nước đang sôi? Theo em vì sao?" },
        { en: "Why is the thermometer held so that it does not rest on the bottom of the beaker?",
          vi: "Vì sao nhiệt kế được kẹp sao cho không chạm đáy cốc?" }
      ] },
      { pts: [
        { en: "Look back: what problems did you have, and how did you solve them?",
          vi: "Nhìn lại: em gặp khó khăn gì và đã giải quyết thế nào?" },
        { en: "What did you do to stay safe? Could you have made the investigation safer?",
          vi: "Em đã làm gì để an toàn? Có thể làm thí nghiệm an toàn hơn không?" }
      ], ideas: [10] }
    ]
  };

  // ======================= 2.3 Explaining changes of state =======================
  S2["2.3"] = {
    defs: {
      "expand": { en: "to get bigger and take up more space", vi: "to ra và chiếm nhiều chỗ hơn" },
      "heat energy": { en: "energy that moves from a hotter place to a cooler one; it makes particles move more", vi: "năng lượng truyền từ chỗ nóng hơn sang chỗ lạnh hơn; nó làm các hạt chuyển động mạnh hơn" },
      "transferred": { en: "moved from one place or thing to another", vi: "được chuyển từ nơi này (vật này) sang nơi khác (vật khác)" },
      "attractive force": { en: "a pull between particles that holds them together", vi: "lực kéo giữa các hạt, giữ chúng lại với nhau" }
    },
    blocks: [
      { h: { en: "Heating solids", vi: "Đun nóng chất rắn" } },
      { key: { en: "When a solid is heated it ==**expands**== (gets bigger).",
               vi: "Khi bị đun nóng, chất rắn ==**nở ra (expand)**== (to ra)." }, ideas: [0] },
      { pts: [
        { en: "Warm-up: name each change of state (melting: solid to …), and sort properties such as 'can be poured' into solid, liquid or gas.",
          vi: "Khởi động: gọi tên từng sự chuyển thể (nóng chảy: rắn sang …), và xếp các tính chất như “rót được” vào rắn, lỏng hay khí." },
        { en: "In a solid the particles are in a fixed pattern, tightly packed and held together strongly. They vibrate.",
          vi: "Trong chất rắn, các hạt xếp trật tự cố định, khít nhau và liên kết chặt. Chúng dao động." }
      ], ideas: [0] },
      { pts: [
        { en: "Heating a solid means **heat energy** is **transferred** to its particles.",
          vi: "Đun nóng chất rắn nghĩa là **năng lượng nhiệt (heat energy)** **được truyền (transferred)** cho các hạt của nó." },
        { en: "==The more energy they have, the more they vibrate== – and the more space they take up, so the solid expands.",
          vi: "==Hạt càng có nhiều năng lượng thì dao động càng mạnh== – và chiếm càng nhiều chỗ, nên chất rắn nở ra." },
        { en: "They are still held in position by the **attractive forces** between them.",
          vi: "Chúng vẫn được giữ đúng vị trí bởi **lực hút (attractive force)** giữa chúng." }
      ], ideas: [1] },
      { fig: { svg: figHeatSolid, caption: { en: "Heating a solid", vi: "Đun nóng chất rắn" } } },

      { h: { en: "Melting solids", vi: "Chất rắn nóng chảy" } },
      { key: { en: "Heat a solid more strongly and its particles vibrate so much that ==they break out of the fixed pattern==: it melts.",
               vi: "Đun chất rắn mạnh hơn, các hạt dao động mạnh đến mức ==thoát khỏi trật tự cố định==: nó nóng chảy." }, ideas: [2] },
      { pts: [
        { en: "'Heating more strongly' means transferring even more heat energy to the particles.",
          vi: "“Đun mạnh hơn” nghĩa là truyền thêm nhiều năng lượng nhiệt cho các hạt." },
        { en: "The forces can no longer hold them in a pattern; they slide past one another – ==moving, not just vibrating==.",
          vi: "Lực hút không còn giữ được chúng theo trật tự; chúng trượt qua nhau – ==di chuyển, không chỉ dao động==." },
        { en: "The forces are still strong enough to keep the particles touching: the solid has become a liquid.",
          vi: "Lực hút vẫn đủ mạnh để các hạt còn chạm nhau: chất rắn đã thành chất lỏng." },
        { en: "Heat the liquid more and its particles get more energy, so they vibrate and move even more.",
          vi: "Đun chất lỏng nhiều hơn, các hạt nhận thêm năng lượng nên dao động và di chuyển càng mạnh." }
      ], ideas: [2] },

      { h: { en: "Boiling liquids", vi: "Chất lỏng sôi" } },
      { key: { en: "Particles with enough energy ==break the weak forces and escape as a gas==: the liquid evaporates and boils.",
               vi: "Các hạt có đủ năng lượng ==phá vỡ lực hút yếu và thoát ra thành khí==: chất lỏng bay hơi và sôi." }, ideas: [3] },
      { pts: [
        { en: "In a liquid the particles touch each other and are held together weakly.",
          vi: "Trong chất lỏng, các hạt chạm nhau và liên kết yếu." },
        { en: "As heat energy is transferred to them, they move more.",
          vi: "Khi được truyền năng lượng nhiệt, chúng chuyển động mạnh hơn." },
        { en: "Some get enough energy to break free; they move freely and escape as gas particles.",
          vi: "Một số hạt có đủ năng lượng để thoát ra; chúng chuyển động tự do và bay đi thành hạt khí." }
      ], ideas: [3] },
      { fig: { svg: figBoil, wide: true, caption: { en: "The fastest particles escape as a gas", vi: "Những hạt nhanh nhất thoát ra thành khí" } } },

      { h: { en: "Cooling gases", vi: "Làm lạnh chất khí" } },
      { key: { en: "Gas particles that reach a cold surface ==lose energy, slow down and move closer==: the gas condenses.",
               vi: "Hạt khí chạm vào bề mặt lạnh thì ==mất năng lượng, chậm lại và lại gần nhau==: chất khí ngưng tụ." }, ideas: [4] },
      { pts: [
        { en: "Gas particles are free to move anywhere and spread out; no forces hold them.",
          vi: "Hạt khí tự do di chuyển khắp nơi và tản ra; không có lực nào giữ chúng." },
        { en: "When a gas gets cooler it condenses to form a liquid.",
          vi: "Khi chất khí lạnh đi, nó ngưng tụ thành chất lỏng." },
        { en: "At a cold surface, some heat energy passes from the particles to the surface; they move less, get closer and form a liquid.",
          vi: "Ở bề mặt lạnh, một phần năng lượng nhiệt truyền từ các hạt sang bề mặt; chúng chuyển động ít đi, lại gần nhau và tạo thành chất lỏng." }
      ], ideas: [4] },
      { fig: { svg: figCold, caption: { en: "Particles slow down at a cold surface", vi: "Các hạt chậm lại ở bề mặt lạnh" } } },

      { h: { en: "Freezing liquids", vi: "Chất lỏng đông đặc" } },
      { key: { en: "As a liquid loses energy, its particles slow down until they ==only vibrate, in a fixed pattern==: it freezes.",
               vi: "Khi chất lỏng mất năng lượng, các hạt chậm dần cho đến khi ==chỉ còn dao động, theo trật tự cố định==: nó đông đặc." }, ideas: [5] },
      { pts: [
        { en: "Heat energy passes from the particles to the surroundings; they move more slowly and the liquid cools.",
          vi: "Năng lượng nhiệt truyền từ các hạt ra môi trường xung quanh; chúng chuyển động chậm lại và chất lỏng nguội đi." },
        { en: "The cooler the liquid, the less energy its particles have, and the less they can move or slide past each other.",
          vi: "Chất lỏng càng nguội, các hạt càng ít năng lượng, càng khó di chuyển hay trượt qua nhau." },
        { en: "In the end they cannot flow at all – they only vibrate, arranged in a fixed pattern: a solid.",
          vi: "Cuối cùng chúng không chảy được nữa – chỉ dao động, xếp theo trật tự cố định: một chất rắn." }
      ], ideas: [5] },
      { fig: { svg: figFreeze, caption: { en: "Particles in a liquid (left) and in a solid (right)", vi: "Các hạt trong chất lỏng (trái) và trong chất rắn (phải)" } } },
      { pts: [
        { en: "Now use particle theory to explain everyday things: try the questions below.",
          vi: "Giờ hãy dùng thuyết hạt giải thích những điều quen thuộc: làm các câu hỏi dưới đây." }
      ], ideas: [6] },
      { q: [
        { en: "Explain why a solid expands when it is heated.", vi: "Giải thích vì sao chất rắn nở ra khi bị đun nóng." },
        { en: "Use particle theory to explain why solids and liquids cannot be compressed (squashed into a smaller volume).",
          vi: "Dùng thuyết hạt giải thích vì sao chất rắn và chất lỏng không nén được (không ép được vào thể tích nhỏ hơn)." },
        { en: "Use particle theory to explain why liquids and gases can flow.", vi: "Dùng thuyết hạt giải thích vì sao chất lỏng và chất khí chảy được." },
        { en: "Use particle theory to explain how a liquid changes to a gas.", vi: "Dùng thuyết hạt giải thích chất lỏng chuyển thành chất khí như thế nào." },
        { en: "Use particle theory to explain how a liquid becomes a solid.", vi: "Dùng thuyết hạt giải thích chất lỏng trở thành chất rắn như thế nào." },
        { en: "Use particle theory to explain what happens when steam in the bathroom hits a cold mirror.",
          vi: "Dùng thuyết hạt giải thích điều xảy ra khi hơi nước trong phòng tắm gặp tấm gương lạnh." },
        { en: "Copy the flow chart and name processes A–D: solid →A→ liquid →B→ gas, and gas →D→ liquid →C→ solid.",
          vi: "Chép sơ đồ và gọi tên các quá trình A–D: rắn →A→ lỏng →B→ khí, và khí →D→ lỏng →C→ rắn." }
      ] },

      { h: { en: "Modelling changes of state", vi: "Mô phỏng sự chuyển thể" } },
      { key: { en: "Act out each change of state as a class – then decide ==how good a model it is==.",
               vi: "Cả lớp đóng vai từng sự chuyển thể – rồi đánh giá ==mô hình đó tốt đến mức nào==." }, ideas: [7, 8] },
      { pts: [
        { en: "You need a lot of space.",
          vi: "Cần nhiều chỗ trống." },
        { en: "Solid to liquid: stand as solid particles, be 'heated' gently, then strongly until you melt.",
          vi: "Rắn sang lỏng: đứng như các hạt chất rắn, được “đun” nhẹ, rồi mạnh cho đến khi nóng chảy." },
        { en: "Liquid to gas: move as liquid particles, be heated gently, then strongly until you boil.",
          vi: "Lỏng sang khí: di chuyển như các hạt chất lỏng, được đun nhẹ, rồi mạnh cho đến khi sôi." }
      ], ideas: [7] },
      { pts: [
        { en: "Gas to liquid: move as gas particles; part of the room is a 'cold surface' – near it, start to condense.",
          vi: "Khí sang lỏng: di chuyển như hạt khí; một góc phòng là “bề mặt lạnh” – đến gần đó thì bắt đầu ngưng tụ." },
        { en: "Liquid to solid: move as liquid particles, then imagine being put in a freezer and become a solid.",
          vi: "Lỏng sang rắn: di chuyển như hạt chất lỏng, rồi tưởng tượng bị cho vào ngăn đá và trở thành chất rắn." }
      ], ideas: [8] },
      { q: [
        { en: "For each change (melting, boiling, condensing, freezing): describe how you acted. Was it a good or a bad model of particle theory? Why?",
          vi: "Với mỗi sự chuyển thể (nóng chảy, sôi, ngưng tụ, đông đặc): mô tả em đã đóng vai thế nào. Đó là mô hình tốt hay chưa tốt cho thuyết hạt? Vì sao?" },
        { en: "How did you learn and remember the structure of solids, liquids and gases?",
          vi: "Em đã học và ghi nhớ cấu tạo của chất rắn, lỏng, khí bằng cách nào?" }
      ] },
      { pts: [
        { en: "In short: how particles behave depends on ==how much energy they have==.",
          vi: "Tóm lại: các hạt biểu hiện thế nào phụ thuộc vào ==chúng có bao nhiêu năng lượng==." },
        { en: "Heating transfers energy to the particles; cooling transfers energy away from them.",
          vi: "Đun nóng truyền năng lượng cho các hạt; làm lạnh lấy năng lượng ra khỏi chúng." },
        { en: "The energy decides whether the forces can still hold the particles together.",
          vi: "Năng lượng quyết định lực hút còn giữ được các hạt với nhau hay không." }
      ], ideas: [9] },
      { fig: { svg: figEnergy, wide: true, caption: { en: "Energy in, energy out", vi: "Năng lượng vào, năng lượng ra" } } }
    ]
  };

  // ======================= 2.4 The water cycle =======================
  S2["2.4"] = {
    skip: [9],                 // Activity 2.4.1: make a water cycle poster and peer-assess it (class activity)
    defs: {
      "atmosphere": { en: "the layer of air around the Earth", vi: "lớp không khí bao quanh Trái Đất" },
      "water cycle": { en: "the never-ending journey of water between the land, the seas and the atmosphere", vi: "hành trình không ngừng của nước giữa đất liền, biển và khí quyển" },
      "water vapour": { en: "water in the gas state; it is invisible", vi: "nước ở thể khí; không nhìn thấy được" },
      "transpiration": { en: "water evaporating into the air from plants, mostly from their leaves", vi: "nước bay hơi từ cây vào không khí, chủ yếu qua lá" },
      "precipitation": { en: "water falling from clouds as rain, snow, hail or sleet", vi: "nước rơi từ mây xuống dưới dạng mưa, tuyết, mưa đá hay mưa tuyết" },
      "open water": { en: "large areas of water such as big lakes and the oceans", vi: "những vùng nước rộng như hồ lớn và đại dương" },
      "groundwater": { en: "water that has soaked into the soil and rocks underground", vi: "nước đã thấm vào đất và đá dưới mặt đất" },
      "surface run-off": { en: "water that flows over the ground straight into rivers, lakes and oceans", vi: "nước chảy trên mặt đất thẳng vào sông, hồ và đại dương" }
    },
    blocks: [
      { h: { en: "The water cycle", vi: "Vòng tuần hoàn của nước" } },
      { key: { en: "Water on Earth is always moving, recycled again and again in the **water cycle**.",
               vi: "Nước trên Trái Đất luôn chuyển động, được tái sử dụng hết lần này đến lần khác trong **vòng tuần hoàn của nước (water cycle)**." }, ideas: [1] },
      { pts: [
        { en: "Warm-up: think for one minute about where rain comes from, discuss for two minutes, then write your ideas down.",
          vi: "Khởi động: nghĩ một phút xem mưa từ đâu đến, thảo luận hai phút, rồi viết ý kiến ra." },
        { en: "Water is vital for every living thing. ==Your body is at least 60% water==.",
          vi: "Nước rất cần cho mọi sinh vật. ==Cơ thể em có ít nhất 60% là nước==." }
      ], ideas: [0] },
      { pts: [
        { en: "Water moves between rivers, lakes, oceans, the land and the **atmosphere** (the air around the Earth).",
          vi: "Nước di chuyển giữa sông, hồ, đại dương, đất liền và **khí quyển (atmosphere)** (lớp không khí quanh Trái Đất)." },
        { en: "The cycle never stops: you still use the same water that the ancient Greeks and Romans used.",
          vi: "Vòng tuần hoàn không bao giờ dừng: em vẫn đang dùng chính nước mà người Hy Lạp và La Mã cổ đại đã dùng." },
        { en: "The Earth has been recycling its water for ==more than four billion years==.",
          vi: "Trái Đất đã tái sử dụng nước của mình suốt ==hơn bốn tỉ năm==." }
      ], ideas: [1] },
      { fig: { svg: figWaterCycle, wide: true, caption: { en: "The water cycle", vi: "Vòng tuần hoàn của nước" } } },

      { h: { en: "Water moves into the atmosphere", vi: "Nước đi vào khí quyển" } },
      { key: { en: "The Sun's energy turns some liquid water into **water vapour**: ==evaporation==.",
               vi: "Năng lượng Mặt Trời biến một phần nước lỏng thành **hơi nước (water vapour)**: ==sự bay hơi==." }, ideas: [2] },
      { pts: [
        { en: "The Sun heats the Earth, warming the water in rivers, lakes and oceans.",
          vi: "Mặt Trời sưởi ấm Trái Đất, làm nước trong sông, hồ, đại dương ấm lên." },
        { en: "Some water particles gain enough energy to break free of the forces holding them, and become a gas.",
          vi: "Một số hạt nước nhận đủ năng lượng để thoát khỏi lực giữ chúng, và trở thành khí." },
        { en: "Water also evaporates into the atmosphere from plants: this is **transpiration**.",
          vi: "Nước cũng bay hơi từ cây vào khí quyển: đó là **sự thoát hơi nước (transpiration)**." }
      ], ideas: [2] },
      { vz: 2 },

      { h: { en: "Water in the atmosphere cools down", vi: "Nước trong khí quyển lạnh đi" } },
      { key: { en: "High up, water vapour cools and ==condenses into tiny droplets==, forming clouds.",
               vi: "Trên cao, hơi nước lạnh đi và ==ngưng tụ thành những giọt nước li ti==, tạo thành mây." }, ideas: [3] },
      { pts: [
        { en: "This is condensation: the particles lose energy and cannot move so fast.",
          vi: "Đó là sự ngưng tụ: các hạt mất năng lượng và không chuyển động nhanh được nữa." },
        { en: "You can see the same thing when water vapour condenses on a cold window.",
          vi: "Em thấy hiện tượng tương tự khi hơi nước ngưng tụ trên ô cửa kính lạnh." },
        { en: "Air currents high in the atmosphere carry clouds around the world.",
          vi: "Các luồng không khí trên cao đưa mây đi khắp thế giới." }
      ], ideas: [3] },

      { h: { en: "Water falls from clouds", vi: "Nước rơi từ mây" } },
      { key: { en: "Rain, snow, hail and sleet are all **precipitation**.",
               vi: "Mưa, tuyết, mưa đá và mưa tuyết đều là **giáng thủy (precipitation)**." }, ideas: [4] },
      { pts: [
        { en: "When a lot of water has condensed, the droplets get ==too heavy for the air to hold==.",
          vi: "Khi rất nhiều nước đã ngưng tụ, các giọt trở nên ==quá nặng để không khí giữ lại==." },
        { en: "They fall back to Earth as rain – or, if the drops get colder, as snow, hail or sleet.",
          vi: "Chúng rơi xuống Trái Đất thành mưa – hoặc, nếu giọt nước lạnh hơn, thành tuyết, mưa đá hay mưa tuyết." }
      ], ideas: [4] },
      { vz: 4 },

      { h: { en: "Water falls on the Earth", vi: "Nước rơi xuống mặt đất" } },
      { key: { en: "Where precipitation lands decides ==where it goes next==.",
               vi: "Giáng thủy rơi ở đâu sẽ quyết định ==nó đi đâu tiếp theo==." }, ideas: [5] },
      { pts: [
        { en: "It collects in rivers and **open water**: large lakes and the oceans.",
          vi: "Nó tụ lại trong sông và **vùng nước mặt (open water)**: hồ lớn và đại dương." },
        { en: "Rain that falls straight onto rivers, lakes and oceans evaporates again, and the cycle restarts.",
          vi: "Mưa rơi thẳng xuống sông, hồ, đại dương lại bay hơi, và vòng tuần hoàn bắt đầu lại." },
        { en: "Rain on plants may evaporate from the leaves or trickle down to the ground, where roots can take some up.",
          vi: "Mưa rơi trên cây có thể bay hơi từ lá hoặc nhỏ xuống đất, nơi rễ cây hút lại một phần." }
      ], ideas: [5] },

      { h: { en: "Water in the ground", vi: "Nước trong lòng đất" } },
      { key: { en: "Some water soaks into the ground, some is frozen for a while, and some ==runs straight over the surface==.",
               vi: "Một phần nước thấm vào đất, một phần đóng băng một thời gian, và một phần ==chảy thẳng trên mặt đất==." }, ideas: [6, 7, 8] },
      { pts: [
        { en: "Water that soaks into the soil and rocks is **groundwater**.",
          vi: "Nước thấm vào đất và đá gọi là **nước ngầm (groundwater)**." },
        { en: "Some stays in the shallow soil and moves towards streams and rivers; deeper water refills underground stores.",
          vi: "Một phần ở lại lớp đất nông và chảy dần về suối, sông; phần thấm sâu hơn bổ sung cho các kho nước ngầm." },
        { en: "Some moves through the ground until it reaches rivers, large lakes or the oceans.",
          vi: "Một phần di chuyển trong lòng đất cho đến khi tới sông, hồ lớn hay đại dương." }
      ], ideas: [6] },
      { vz: 6 },
      { pts: [
        { en: "In cold climates precipitation can build up on land as snow, ice or glaciers.",
          vi: "Ở vùng khí hậu lạnh, giáng thủy có thể tích tụ trên đất liền thành tuyết, băng hay sông băng." },
        { en: "When it gets warmer they melt; the water soaks into the ground or flows into rivers and the ocean.",
          vi: "Khi trời ấm lên chúng tan chảy; nước thấm vào đất hoặc chảy ra sông và đại dương." }
      ], ideas: [7] },
      { pts: [
        { en: "Water flowing over the ground straight into rivers, lakes and oceans is **surface run-off**.",
          vi: "Nước chảy trên mặt đất thẳng vào sông, hồ, đại dương là **dòng chảy mặt (surface run-off)**." },
        { en: "A lot of run-off carries soil into rivers, which can ==silt up and become blocked==.",
          vi: "Dòng chảy mặt lớn cuốn đất xuống sông, làm sông ==bị bồi lấp và tắc nghẽn==." }
      ], ideas: [8] },
      { pts: [
        { en: "The questions link the water cycle to your own life: your drinking water, keeping a supply, and how much you use.",
          vi: "Các câu hỏi gắn vòng tuần hoàn của nước với đời sống của em: nước uống, giữ nguồn nước và lượng nước em dùng." }
      ], ideas: [10] },
      { q: [
        { en: "What are the different types of precipitation?", vi: "Có những dạng giáng thủy nào?" },
        { en: "How does rain form?", vi: "Mưa hình thành như thế nào?" },
        { en: "Use particle theory to explain how a pool of water on the road disappears.", vi: "Dùng thuyết hạt giải thích vì sao vũng nước trên đường biến mất." },
        { en: "Where does your drinking water come from?", vi: "Nước uống của em đến từ đâu?" },
        { en: "How have people made sure they always have a supply of water? (You may need to do some research.)",
          vi: "Con người đã làm gì để luôn có nguồn nước? (Em có thể cần tìm hiểu thêm.)" },
        { en: "What do we use water for in our bodies? What else do we use water for?", vi: "Cơ thể chúng ta dùng nước để làm gì? Chúng ta còn dùng nước vào việc gì khác?" },
        { en: "Think about all the water you used today. Work out roughly how much water you use in one day.",
          vi: "Nghĩ về tất cả lượng nước em đã dùng hôm nay. Ước tính em dùng bao nhiêu nước trong một ngày." }
      ] }
    ]
  };

  // ======================= 2.5 Atoms, elements and the Periodic Table =======================
  S2["2.5"] = {
    defs: {
      "atom": { en: "the smallest piece of an element; the word means 'cannot be divided'", vi: "phần nhỏ nhất của một nguyên tố; từ này có nghĩa là “không thể chia nhỏ”" },
      "nanotube": { en: "a tiny tube made of carbon atoms; 'nano' means very, very small", vi: "ống cực nhỏ làm từ các nguyên tử carbon; “nano” nghĩa là rất, rất nhỏ" },
      "element": { en: "a substance made of only one kind of atom, such as carbon, gold or oxygen", vi: "chất chỉ gồm một loại nguyên tử, như carbon, vàng hay oxygen" },
      "The Periodic Table": { en: "a chart that arranges all the elements in rows and columns, with similar elements close together", vi: "bảng sắp xếp mọi nguyên tố theo hàng và cột, các nguyên tố giống nhau đứng gần nhau" },
      "period": { en: "a row of the Periodic Table; across it, from left to right, the atoms get heavier", vi: "một hàng của bảng tuần hoàn; đi từ trái sang phải, nguyên tử nặng dần" },
      "group": { en: "a column of the Periodic Table", vi: "một cột của bảng tuần hoàn" },
      "symbol": { en: "a short way of writing an element's name: one capital letter, sometimes followed by a small letter", vi: "cách viết tắt tên nguyên tố: một chữ in hoa, đôi khi kèm một chữ thường" },
      "metals": { en: "elements that are usually shiny and conduct heat and electricity; in the book's table they are yellow", vi: "các nguyên tố thường sáng bóng, dẫn nhiệt và dẫn điện; trong bảng của sách chúng màu vàng" },
      "non-metal": { en: "an element that is not a metal; most are gases or dull solids (blue in the book's table)", vi: "nguyên tố không phải kim loại; phần lớn là chất khí hoặc chất rắn xỉn màu (màu xanh trong bảng của sách)" }
    },
    blocks: [
      { h: { en: "What are atoms?", vi: "Nguyên tử là gì?" } },
      { key: { en: "Everything is made of tiny pieces called **atoms** – the word means ==‘cannot be divided’==.",
               vi: "Mọi thứ đều được tạo từ những phần rất nhỏ gọi là **nguyên tử (atom)** – từ này nghĩa là ==“không thể chia nhỏ”==." }, ideas: [0] },
      { pts: [
        { en: "Warm-up: draw the particles in a solid and explain how they change when it melts. What must you do to make it melt?",
          vi: "Khởi động: vẽ các hạt trong chất rắn và giải thích chúng thay đổi thế nào khi nóng chảy. Phải làm gì để nó nóng chảy?" },
        { en: "Over 2000 years ago the Greek thinker Democritus imagined cutting a substance into smaller and smaller pieces.",
          vi: "Hơn 2000 năm trước, nhà triết học Hy Lạp Democritus tưởng tượng cắt một chất thành những mảnh ngày càng nhỏ." },
        { en: "In the end you would reach a piece too small to cut any more: he called it an atom.",
          vi: "Cuối cùng sẽ được một mảnh nhỏ đến mức không cắt được nữa: ông gọi nó là nguyên tử." }
      ], ideas: [0] },
      { pts: [
        { en: "Today we know that ==atoms really exist==.",
          vi: "Ngày nay ta biết ==nguyên tử thật sự tồn tại==." },
        { en: "Special microscopes (scanning tunnelling microscopes) can even show some large atoms, like those in carbon **nanotubes**.",
          vi: "Những kính hiển vi đặc biệt (kính hiển vi quét xuyên hầm) còn cho thấy một số nguyên tử lớn, như trong **ống nano (nanotube)** carbon." },
        { en: "'Nano' means very, very small.",
          vi: "“Nano” nghĩa là rất, rất nhỏ." }
      ], ideas: [1] },
      { vz: 1 },

      { h: { en: "Different types of atom", vi: "Các loại nguyên tử khác nhau" } },
      { key: { en: "A substance made of ==only one kind of atom== is an **element**.",
               vi: "Chất chỉ gồm ==một loại nguyên tử== là một **nguyên tố (element)**." }, ideas: [3] },
      { pts: [
        { en: "Scientists have found 94 kinds of atom that occur naturally; another 24 kinds have been made in laboratories.",
          vi: "Các nhà khoa học đã tìm ra 94 loại nguyên tử có trong tự nhiên; 24 loại khác được tạo ra trong phòng thí nghiệm." }
      ], ideas: [2] },
      { pts: [
        { en: "Carbon is made only of carbon atoms, gold only of gold atoms, silver only of silver atoms.",
          vi: "Carbon chỉ gồm nguyên tử carbon, vàng chỉ gồm nguyên tử vàng, bạc chỉ gồm nguyên tử bạc." },
        { en: "Each kind of atom has its own properties, so ==each element has its own properties==.",
          vi: "Mỗi loại nguyên tử có tính chất riêng, nên ==mỗi nguyên tố có tính chất riêng==." },
        { en: "A ring of pure silver is made of identical silver atoms, packed in rows.",
          vi: "Chiếc nhẫn bạc nguyên chất gồm các nguyên tử bạc giống hệt nhau, xếp thành hàng." }
      ], ideas: [3] },
      { fig: { svg: figSilver, caption: { en: "The atoms in a pure silver ring", vi: "Các nguyên tử trong chiếc nhẫn bạc nguyên chất" } } },
      { q: [
        { en: "What are atoms?", vi: "Nguyên tử là gì?" },
        { en: "If there are 94 kinds of naturally occurring atom, how many naturally occurring elements are there?",
          vi: "Nếu có 94 loại nguyên tử trong tự nhiên thì có bao nhiêu nguyên tố trong tự nhiên?" }
      ] },

      { h: { en: "Atoms joining together", vi: "Các nguyên tử liên kết với nhau" } },
      { key: { en: "In an element the atoms may be ==apart, packed closely, or joined in small groups==.",
               vi: "Trong một nguyên tố, các nguyên tử có thể ==tách rời, xếp khít nhau, hoặc nối thành nhóm nhỏ==." }, ideas: [4] },
      { pts: [
        { en: "In six elements, such as neon (a gas), the atoms move around freely, not attached to each other.",
          vi: "Ở sáu nguyên tố, như neon (một chất khí), các nguyên tử chuyển động tự do, không gắn với nhau." },
        { en: "In most elements, such as gold and other metals, the atoms are packed closely together.",
          vi: "Ở phần lớn nguyên tố, như vàng và các kim loại khác, các nguyên tử xếp khít nhau." },
        { en: "In a few, such as oxygen and sulfur, atoms join into small particles: oxygen ==2 atoms==, sulfur ==8 atoms==.",
          vi: "Ở một số ít, như oxygen và lưu huỳnh, nguyên tử nối thành hạt nhỏ: oxygen ==2 nguyên tử==, lưu huỳnh ==8 nguyên tử==." }
      ], ideas: [4] },
      { fig: { svg: figAtoms, wide: true, caption: { en: "Atoms of neon and gold; particles of oxygen and sulfur", vi: "Nguyên tử neon và vàng; hạt oxygen và lưu huỳnh" } } },

      { h: { en: "Arranging the elements", vi: "Sắp xếp các nguyên tố" } },
      { key: { en: "Scientists arrange all the elements in one very useful chart: **The Periodic Table**.",
               vi: "Các nhà khoa học sắp xếp mọi nguyên tố trong một bảng rất hữu ích: **bảng tuần hoàn (The Periodic Table)**." }, ideas: [5] },
      { pts: [
        { en: "The full table of all 118 known elements is large and complex – there may be one on your lab wall.",
          vi: "Bảng đầy đủ gồm cả 118 nguyên tố đã biết rất lớn và phức tạp – có thể có một bảng trên tường phòng thí nghiệm." },
        { en: "Here you look only at ==the first 20 elements==.",
          vi: "Ở đây em chỉ xem ==20 nguyên tố đầu tiên==." }
      ], ideas: [5] },
      { fig: { svg: figTable, wide: true, caption: { en: "The first 20 elements of the Periodic Table", vi: "20 nguyên tố đầu của bảng tuần hoàn" } } },

      { h: { en: "Groups and periods", vi: "Nhóm và chu kì" } },
      { key: { en: "The rows are **periods** and the columns are **groups**.",
               vi: "Các hàng là **chu kì (period)** và các cột là **nhóm (group)**." }, ideas: [6] },
      { pts: [
        { en: "Read across a period from left to right: ==the atoms get heavier==.",
          vi: "Đọc một chu kì từ trái sang phải: ==nguyên tử nặng dần==." },
        { en: "Hydrogen atoms have the smallest mass, then helium atoms, then lithium atoms, and so on.",
          vi: "Nguyên tử hydrogen có khối lượng nhỏ nhất, rồi đến helium, rồi lithium, cứ thế tiếp tục." }
      ], ideas: [6] },

      { h: { en: "Chemical symbols", vi: "Kí hiệu hoá học" } },
      { key: { en: "Each element has a **symbol**: a short way of writing its name.",
               vi: "Mỗi nguyên tố có một **kí hiệu (symbol)**: cách viết tắt tên của nó." }, ideas: [7] },
      { pts: [
        { en: "Sometimes it is the first letter of the English name: oxygen is O.",
          vi: "Đôi khi là chữ cái đầu của tên tiếng Anh: oxygen là O." },
        { en: "Sometimes another letter of the name is added: helium is He.",
          vi: "Đôi khi thêm một chữ khác trong tên: helium là He." },
        { en: "Sometimes it comes from another language: sodium is Na, from its old Latin name natrium.",
          vi: "Đôi khi lấy từ ngôn ngữ khác: sodium là Na, từ tên Latin cổ natrium." },
        { en: "Rule: ==first letter upper case, second letter (if any) lower case==.",
          vi: "Quy tắc: ==chữ đầu viết hoa, chữ thứ hai (nếu có) viết thường==." },
        { en: "Examples from the book's photos: aluminium Al, zinc Zn, lead Pb, copper Cu, iron Fe, bromine Br.",
          vi: "Ví dụ trong ảnh của sách: nhôm Al, kẽm Zn, chì Pb, đồng Cu, sắt Fe, brom Br." }
      ], ideas: [7] },
      { vz: 7 },
      { pts: [
        { en: "Practise: name elements from their symbols, find symbols from names, and spot elements in the same period or group.",
          vi: "Luyện tập: gọi tên nguyên tố từ kí hiệu, tìm kí hiệu từ tên, và tìm các nguyên tố cùng chu kì hoặc cùng nhóm." }
      ], ideas: [9] },
      { q: [
        { en: "Name the elements with the symbols Mg, Be, Li and N.", vi: "Gọi tên các nguyên tố có kí hiệu Mg, Be, Li và N." },
        { en: "Find the symbols for aluminium, boron, fluorine and potassium.", vi: "Tìm kí hiệu của nhôm, boron, fluorine và kali (potassium)." },
        { en: "Which element has atoms with the smallest mass?", vi: "Nguyên tố nào có nguyên tử khối lượng nhỏ nhất?" },
        { en: "Of the first 20 elements, which has atoms with the greatest mass?", vi: "Trong 20 nguyên tố đầu, nguyên tố nào có nguyên tử khối lượng lớn nhất?" },
        { en: "Give the names (not symbols) of two elements in the same period as magnesium.", vi: "Nêu tên (không phải kí hiệu) của hai nguyên tố cùng chu kì với magnesium." },
        { en: "Give the symbols (not names) of two elements in the same group as helium.", vi: "Nêu kí hiệu (không phải tên) của hai nguyên tố cùng nhóm với helium." }
      ] },

      { h: { en: "Metals and non-metals", vi: "Kim loại và phi kim" } },
      { key: { en: "The table puts ==elements with similar properties close together==.",
               vi: "Bảng tuần hoàn xếp ==các nguyên tố có tính chất giống nhau ở gần nhau==." }, ideas: [8] },
      { pts: [
        { en: "In the book's diagram the **metals** are in yellow boxes and the **non-metals** in blue boxes.",
          vi: "Trong sơ đồ của sách, **kim loại (metals)** nằm trong ô vàng và **phi kim (non-metal)** trong ô xanh." },
        { en: "The metals among the first 20: lithium, beryllium, sodium, magnesium, aluminium, potassium and calcium.",
          vi: "Các kim loại trong 20 nguyên tố đầu: lithium, beryllium, sodium, magnesium, nhôm, kali (potassium) và calcium." },
        { en: "The other 13 are non-metals.",
          vi: "13 nguyên tố còn lại là phi kim." }
      ], ideas: [8] },
      { vz: 8 },

      { h: { en: "Activity: Learning the symbols for the elements", vi: "Hoạt động: Học kí hiệu các nguyên tố" } },
      { key: { en: "Invent a game to learn ==20 elements and their symbols==.",
               vi: "Tự nghĩ ra một trò chơi để học ==20 nguyên tố và kí hiệu của chúng==." }, ideas: [10] },
      { pts: [
        { en: "Make one set of cards with names and another with symbols. Your game can be for one or two players.",
          vi: "Làm một bộ thẻ ghi tên và một bộ ghi kí hiệu. Trò chơi có thể cho một hoặc hai người." },
        { en: "Hydrogen H, Helium He, Lithium Li, Beryllium Be, Boron B, Carbon C, Nitrogen N, Oxygen O, Fluorine F, Neon Ne.",
          vi: "Hydrogen H, Helium He, Lithium Li, Beryllium Be, Boron B, Carbon C, Nitrogen N, Oxygen O, Fluorine F, Neon Ne." },
        { en: "Sodium Na, Magnesium Mg, Aluminium Al, Silicon Si, Phosphorus P, Sulfur S, Chlorine Cl, Argon Ar, Potassium K, Calcium Ca.",
          vi: "Sodium Na, Magnesium Mg, Nhôm (aluminium) Al, Silicon Si, Phosphorus P, Lưu huỳnh (sulfur) S, Chlorine Cl, Argon Ar, Kali (potassium) K, Calcium Ca." },
        { en: "Reflect: how do you learn facts best? Does a game help?",
          vi: "Suy ngẫm: em học thuộc kiến thức tốt nhất bằng cách nào? Trò chơi có giúp ích không?" }
      ], ideas: [10] }
    ]
  };

  // ======================= 2.6 Compounds and formulae =======================
  S2["2.6"] = {
    skip: [10],                // Activity 2.6.1: cut out and stick card models of five compounds for a poster (class activity)
    defs: {
      "compound": { en: "a substance made of two or more different kinds of atom bonded tightly together", vi: "chất gồm hai hay nhiều loại nguyên tử khác nhau liên kết chặt với nhau" },
      "bonding": { en: "the chemical word for atoms joining tightly together", vi: "từ hoá học chỉ việc các nguyên tử gắn chặt với nhau" },
      "sodium chloride": { en: "the compound of sodium and chlorine: common salt (NaCl)", vi: "hợp chất của sodium và chlorine: muối ăn (NaCl)" },
      "formula": { en: "the symbols of the elements bonded in a compound, with small numbers showing how many atoms (many: formulae)", vi: "kí hiệu các nguyên tố liên kết trong hợp chất, kèm số nhỏ cho biết số nguyên tử (số nhiều: formulae)" }
    },
    blocks: [
      { h: { en: "What is a compound?", vi: "Hợp chất là gì?" } },
      { key: { en: "When ==different kinds of atom are joined tightly together==, the substance is a **compound**.",
               vi: "Khi ==các loại nguyên tử khác nhau gắn chặt với nhau==, chất đó là một **hợp chất (compound)**." }, ideas: [0] },
      { pts: [
        { en: "Warm-up: in three minutes, test your partner on the symbols for the elements.",
          vi: "Khởi động: trong ba phút, đố bạn về kí hiệu các nguyên tố." },
        { en: "An element is made of only one type of atom; many substances contain more than one type.",
          vi: "Nguyên tố chỉ gồm một loại nguyên tử; nhiều chất chứa nhiều hơn một loại." }
      ], ideas: [0] },
      { vz: 0 },
      { pts: [
        { en: "**Bonding** is the chemical word for two atoms joining tightly together.",
          vi: "**Liên kết (bonding)** là từ hoá học chỉ việc hai nguyên tử gắn chặt với nhau." },
        { en: "In a compound, two or more different kinds of atom are bonded.",
          vi: "Trong hợp chất, hai hay nhiều loại nguyên tử khác nhau liên kết với nhau." },
        { en: "Sodium atoms bond with chlorine atoms to form the compound **sodium chloride**.",
          vi: "Nguyên tử sodium liên kết với nguyên tử chlorine tạo thành hợp chất **sodium chloride (sodium chloride)**." }
      ], ideas: [1] },

      { h: { en: "Properties of elements and compounds", vi: "Tính chất của nguyên tố và hợp chất" } },
      { key: { en: "A compound is ==nothing like the elements it is made from==: it has totally new properties.",
               vi: "Hợp chất ==hoàn toàn không giống các nguyên tố tạo nên nó==: nó có tính chất mới hẳn." }, ideas: [2] },
      { pts: [
        { en: "When two different elements bond, they completely lose their own properties.",
          vi: "Khi hai nguyên tố khác nhau liên kết, chúng mất hẳn tính chất riêng của mình." },
        { en: "Sodium (an element) + chlorine (an element) → sodium chloride (a compound).",
          vi: "Sodium (một nguyên tố) + chlorine (một nguyên tố) → sodium chloride (một hợp chất)." },
        { en: "Sodium chloride is common salt: you may have eaten some today – but ==you would never eat sodium or chlorine==.",
          vi: "Sodium chloride là muối ăn: có thể hôm nay em đã ăn một ít – nhưng ==em sẽ không bao giờ ăn sodium hay chlorine==." }
      ], ideas: [2] },
      { fig: { svg: figSalt, caption: { en: "Two elements make a compound", vi: "Hai nguyên tố tạo thành một hợp chất" } } },
      { q: [
        { en: "Describe two ways in which sodium chloride is different from sodium.", vi: "Nêu hai điểm sodium chloride khác sodium." },
        { en: "Describe two ways in which sodium chloride is different from chlorine.", vi: "Nêu hai điểm sodium chloride khác chlorine." }
      ] },

      { h: { en: "Naming compounds", vi: "Gọi tên hợp chất" } },
      { key: { en: "A compound's chemical name usually ==tells you which elements are in it==.",
               vi: "Tên hoá học của hợp chất thường ==cho biết nó gồm những nguyên tố nào==." }, ideas: [3] },
      { pts: [
        { en: "If the compound contains a metal, the metal's name comes first.",
          vi: "Nếu hợp chất có kim loại, tên kim loại đứng trước." },
        { en: "A non-metal's name is usually changed: sodium + chlorine is not 'sodium chlorine' but sodium chloride.",
          vi: "Tên phi kim thường được đổi: sodium + chlorine không phải “sodium chlorine” mà là sodium chloride." },
        { en: "A compound of two elements often has a name ending in ==‘ide’==.",
          vi: "Hợp chất của hai nguyên tố thường có tên tận cùng bằng ==“ide”==." },
        { en: "The blue crystals of copper sulfate are a compound of copper, sulfur and oxygen.",
          vi: "Tinh thể màu xanh của copper sulfate là hợp chất của đồng, lưu huỳnh và oxygen." }
      ], ideas: [3] },
      { q: [
        { en: "Which two elements are combined in sodium chloride? In hydrogen sulfide? In magnesium oxide?",
          vi: "Hai nguyên tố nào kết hợp trong sodium chloride? Trong hydrogen sulfide? Trong magnesium oxide?" },
        { en: "A student called the compound of calcium and sulfur 'sulfur calcium'. What is wrong? Write the correct name.",
          vi: "Một bạn gọi hợp chất của calcium và lưu huỳnh là “sulfur calcium”. Sai ở đâu? Viết tên đúng." }
      ] },
      { pts: [
        { en: "Some compounds have two elements plus a third one, oxygen. Their names often end in ==‘ate’==.",
          vi: "Một số hợp chất có hai nguyên tố cộng thêm nguyên tố thứ ba là oxygen. Tên chúng thường tận cùng bằng ==“ate”==." },
        { en: "Calcium + carbon + oxygen make calcium carbonate.",
          vi: "Calcium + carbon + oxygen tạo thành calcium carbonate." }
      ], ideas: [4] },
      { vz: 4 },
      { q: [
        { en: "Which three elements are combined in calcium nitrate? In magnesium carbonate? In lithium sulfate?",
          vi: "Ba nguyên tố nào kết hợp trong calcium nitrate? Trong magnesium carbonate? Trong lithium sulfate?" }
      ] },
      { pts: [
        { en: "Sometimes the name tells you how many atoms of each kind are bonded together.",
          vi: "Đôi khi tên gọi cho biết có bao nhiêu nguyên tử mỗi loại liên kết với nhau." },
        { en: "'Di' means two: a carbon dioxide particle is one carbon atom joined to ==two oxygen atoms==.",
          vi: "“Di” nghĩa là hai: một hạt carbon dioxide gồm một nguyên tử carbon nối với ==hai nguyên tử oxygen==." },
        { en: "'Mon' or 'mono' means one: a carbon monoxide particle is one carbon atom joined to ==one oxygen atom==.",
          vi: "“Mon” hay “mono” nghĩa là một: một hạt carbon monoxide gồm một nguyên tử carbon nối với ==một nguyên tử oxygen==." }
      ], ideas: [5] },
      { fig: { svg: figCO, caption: { en: "Particles of carbon dioxide and carbon monoxide", vi: "Hạt carbon dioxide và carbon monoxide" } } },

      { h: { en: "Particle diagrams", vi: "Sơ đồ hạt" } },
      { key: { en: "In a particle diagram, ==different kinds of atom bonded together means a compound==.",
               vi: "Trong sơ đồ hạt, ==các loại nguyên tử khác nhau liên kết với nhau nghĩa là hợp chất==." }, ideas: [6] },
      { pts: [
        { en: "A particle diagram shows which atoms, of which elements, make up a particle.",
          vi: "Sơ đồ hạt cho thấy hạt được tạo từ những nguyên tử nào, của nguyên tố nào." },
        { en: "Carbon dioxide CO₂, water H₂O and methane CH₄ are compounds: each particle has different kinds of atom.",
          vi: "Carbon dioxide CO₂, nước H₂O và methane CH₄ là hợp chất: mỗi hạt có nhiều loại nguyên tử." },
        { en: "Oxygen O₂ is an element: both atoms in its particle are oxygen atoms.",
          vi: "Oxygen O₂ là nguyên tố: cả hai nguyên tử trong hạt của nó đều là oxygen." }
      ], ideas: [6] },
      { fig: { svg: figMolecules, wide: true, caption: { en: "Molecules of carbon dioxide, water, oxygen and methane", vi: "Phân tử carbon dioxide, nước, oxygen và methane" } } },

      { h: { en: "Using formulae", vi: "Dùng công thức hoá học" } },
      { key: { en: "Every compound has a **formula**: the symbols of the elements bonded together in it.",
               vi: "Mỗi hợp chất có một **công thức hóa học (formula)**: kí hiệu các nguyên tố liên kết trong nó." }, ideas: [7] },
      { pts: [
        { en: "Every compound has a chemical name; some also have an everyday name – sodium chloride is also called common salt.",
          vi: "Mỗi hợp chất có tên hoá học; một số còn có tên thường gọi – sodium chloride còn gọi là muối ăn." },
        { en: "Calcium oxide, CaO: one calcium atom bonded with one oxygen atom.",
          vi: "Calcium oxide, CaO: một nguyên tử calcium liên kết với một nguyên tử oxygen." },
        { en: "Carbon dioxide, CO₂: one carbon atom with two oxygen atoms.",
          vi: "Carbon dioxide, CO₂: một nguyên tử carbon với hai nguyên tử oxygen." },
        { en: "Carbon monoxide, CO: one carbon atom with one oxygen atom.",
          vi: "Carbon monoxide, CO: một nguyên tử carbon với một nguyên tử oxygen." },
        { en: "Hydrogen sulfide, H₂S: two hydrogen atoms with one sulfur atom.",
          vi: "Hydrogen sulfide, H₂S: hai nguyên tử hydrogen với một nguyên tử lưu huỳnh." },
        { en: "Calcium carbonate, CaCO₃: one calcium, one carbon and three oxygen atoms.",
          vi: "Calcium carbonate, CaCO₃: một nguyên tử calcium, một carbon và ba oxygen." },
        { en: "Sodium hydroxide, NaOH: one sodium, one oxygen and one hydrogen atom.",
          vi: "Sodium hydroxide, NaOH: một nguyên tử sodium, một oxygen và một hydrogen." }
      ], ideas: [7] },
      { pts: [
        { en: "Read symbols very carefully: ==C is carbon, but Ca is calcium==.",
          vi: "Đọc kí hiệu thật cẩn thận: ==C là carbon, còn Ca là calcium==." },
        { en: "The small number below and to the right of a symbol tells you how many atoms of that element are in the particle.",
          vi: "Số nhỏ ở dưới, bên phải kí hiệu cho biết có bao nhiêu nguyên tử của nguyên tố đó trong hạt." },
        { en: "No number means ==just one atom== of that element.",
          vi: "Không có số nghĩa là ==chỉ một nguyên tử== của nguyên tố đó." }
      ], ideas: [8] },
      { fig: { svg: figFormula, caption: { en: "Reading the formula of calcium carbonate", vi: "Đọc công thức của calcium carbonate" } } },
      { pts: [
        { en: "Practise: tell elements from compounds by their formulae, read formulae and name compounds.",
          vi: "Luyện tập: phân biệt nguyên tố với hợp chất qua công thức, đọc công thức và gọi tên hợp chất." }
      ], ideas: [9] },
      { q: [
        { en: "Which of these are elements and which are compounds? K, O₂, NaCl, Al, Ca, CaCl₂, H₂. Explain your answer.",
          vi: "Chất nào là nguyên tố, chất nào là hợp chất? K, O₂, NaCl, Al, Ca, CaCl₂, H₂. Giải thích." },
        { en: "Sulfur dioxide is SO₂. How many different elements are in it? How many oxygen atoms are bonded to each sulfur atom?",
          vi: "Sulfur dioxide là SO₂. Nó có bao nhiêu nguyên tố khác nhau? Mỗi nguyên tử lưu huỳnh liên kết với bao nhiêu nguyên tử oxygen?" },
        { en: "Water is H₂O. Which two elements are in water, and what does the formula tell you about the numbers of atoms?",
          vi: "Nước là H₂O. Hai nguyên tố nào có trong nước, và công thức cho biết gì về số nguyên tử?" },
        { en: "CO is called carbon monoxide. Suggest why it is not simply called 'carbon oxide'.",
          vi: "CO được gọi là carbon monoxide. Thử giải thích vì sao không gọi đơn giản là “carbon oxide”." },
        { en: "Suggest names for the compounds MgO, NaCl and CaCl₂.", vi: "Gọi tên các hợp chất MgO, NaCl và CaCl₂." },
        { en: "Sodium hydroxide is NaOH and potassium hydroxide is KOH. Which two elements do you think are in all hydroxides?",
          vi: "Sodium hydroxide là NaOH và potassium hydroxide là KOH. Theo em, mọi hydroxide đều có hai nguyên tố nào?" },
        { en: "What is the compound LiOH called, and how many different elements does it contain?",
          vi: "Hợp chất LiOH tên là gì, và nó gồm bao nhiêu nguyên tố khác nhau?" }
      ] }
    ]
  };

  // ======================= 2.7 Compounds and mixtures =======================
  S2["2.7"] = {
    defs: {
      "filings": { en: "tiny, thin pieces of a metal, like a coarse powder; they have sharp edges", vi: "những mảnh kim loại rất nhỏ, mỏng như bột thô; có cạnh sắc" },
      "mixture": { en: "two or more substances mixed together but not bonded; each keeps its own properties", vi: "hai hay nhiều chất trộn lẫn nhưng không liên kết; mỗi chất giữ nguyên tính chất của mình" },
      "pure": { en: "containing only a single substance, with nothing else mixed in", vi: "chỉ chứa một chất duy nhất, không lẫn chất nào khác" },
      "composition": { en: "what something is made of, and how much of each part there is", vi: "một thứ được tạo nên từ những gì, và mỗi thành phần chiếm bao nhiêu" },
      "natural emissions": { en: "gases given out by nature, such as the carbon dioxide animals and plants breathe out", vi: "các khí do tự nhiên thải ra, như carbon dioxide động vật và thực vật thải ra khi hô hấp" },
      "mineral": { en: "a natural substance, such as calcium or magnesium, that can be dissolved in water", vi: "chất có trong tự nhiên, như calcium hay magnesium, có thể hoà tan trong nước" },
      "evaporating basin": { en: "a small, shallow china bowl used for heating a solution to evaporate the water", vi: "bát sứ nhỏ, nông dùng để đun dung dịch cho nước bay hơi" },
      "pipe-clay triangle": { en: "a wire triangle covered with clay tubes that holds an evaporating basin on a tripod", vi: "khung dây hình tam giác bọc ống sứ, dùng để đặt bát sứ lên kiềng ba chân" }
    },
    blocks: [
      { h: { en: "Compounds and mixtures", vi: "Hợp chất và hỗn hợp" } },
      { key: { en: "A compound's properties are ==completely different from those of its elements==.",
               vi: "Tính chất của hợp chất ==hoàn toàn khác tính chất của các nguyên tố tạo nên nó==." }, ideas: [0] },
      { pts: [
        { en: "Warm-up: sort nitrogen, carbon dioxide, calcium chloride, sodium, O₂, CaO, CH₄, H₂O and K into elements and compounds.",
          vi: "Khởi động: xếp nitrogen, carbon dioxide, calcium chloride, sodium, O₂, CaO, CH₄, H₂O và K thành nguyên tố và hợp chất." },
        { en: "Iron is a metal: hard, grey and strong; it conducts heat and electricity and is magnetic.",
          vi: "Sắt là kim loại: cứng, màu xám, bền; dẫn nhiệt, dẫn điện và bị nam châm hút." },
        { en: "Sulfur is a non-metal: yellow and brittle; it does not conduct heat or electricity and is not magnetic.",
          vi: "Lưu huỳnh là phi kim: màu vàng, giòn; không dẫn nhiệt, không dẫn điện và không bị nam châm hút." },
        { en: "The book's photos: a miner carrying sulfur from a volcano crater in Indonesia; a blacksmith making an iron bracelet.",
          vi: "Ảnh trong sách: người thợ mỏ gánh lưu huỳnh từ miệng núi lửa ở Indonesia; người thợ rèn làm vòng tay bằng sắt." }
      ], ideas: [0] },
      { vz: 0 },
      { pts: [
        { en: "Heated together, iron atoms and sulfur atoms bond to form the compound iron sulfide.",
          vi: "Khi đun nóng cùng nhau, nguyên tử sắt và nguyên tử lưu huỳnh liên kết tạo thành hợp chất iron sulfide." },
        { en: "Iron sulfide is ==not magnetic and does not conduct heat or electricity==.",
          vi: "Iron sulfide ==không bị nam châm hút, không dẫn nhiệt và không dẫn điện==." }
      ], ideas: [1] },
      { fig: { svg: figIronSulfur, caption: { en: "Heating iron and sulfur bonds their atoms together", vi: "Đun nóng làm nguyên tử sắt và lưu huỳnh liên kết với nhau" } } },

      { h: { en: "Using iron and sulfur", vi: "Thí nghiệm với sắt và lưu huỳnh" } },
      { key: { en: "Make a mixture and then a compound from iron and sulfur, and ==compare them==.",
               vi: "Tạo một hỗn hợp rồi một hợp chất từ sắt và lưu huỳnh, và ==so sánh chúng==." }, ideas: [2] },
      { pts: [
        { en: "You need: safety glasses, beaker, stirrer, boiling tube, test tube holder, Bunsen burner, powdered sulfur, iron filings, mineral wool.",
          vi: "Cần: kính bảo hộ, cốc, que khuấy, ống nghiệm lớn, kẹp ống nghiệm, đèn Bunsen, bột lưu huỳnh, mạt sắt, bông khoáng." },
        { en: "Safety: iron filings have sharp edges that can hurt skin and eyes – ==never touch your face or eyes== while using them.",
          vi: "An toàn: mạt sắt có cạnh sắc, có thể làm tổn thương da và mắt – ==không chạm tay lên mặt hay mắt== khi dùng." },
        { en: "Wear safety glasses and work in a well-ventilated room.",
          vi: "Đeo kính bảo hộ và làm việc trong phòng thoáng khí." }
      ], ideas: [2] },
      { vz: 2 },
      { pts: [
        { en: "Mixing: 1–3. Put iron **filings** in a beaker, add yellow powdered sulfur and stir until they are spread out evenly.",
          vi: "Trộn: 1–3. Cho **mạt (filings)** sắt vào cốc, thêm bột lưu huỳnh màu vàng và khuấy cho đều." },
        { en: "You now have a **mixture**: iron and sulfur ==keep their own properties== and have not changed chemically.",
          vi: "Giờ em có một **hỗn hợp (mixture)**: sắt và lưu huỳnh ==giữ nguyên tính chất riêng== và không hề biến đổi hoá học." },
        { en: "Their different properties let you separate them. 4. Use a magnet to remove the iron filings.",
          vi: "Nhờ tính chất khác nhau mà tách được chúng. 4. Dùng nam châm hút mạt sắt ra." }
      ], ideas: [3] },
      { vz: 3 },
      { pts: [
        { en: "Making a compound: 1–2. Make the mixture again and heat some of it in a boiling tube.",
          vi: "Tạo hợp chất: 1–2. Làm lại hỗn hợp và đun một ít trong ống nghiệm lớn." },
        { en: "3. Stop heating as soon as it starts to glow: iron and sulfur combine to form iron sulfide.",
          vi: "3. Ngừng đun ngay khi hỗn hợp bắt đầu phát sáng: sắt và lưu huỳnh kết hợp thành iron sulfide." },
        { en: "4–5. Let the tube cool, then try to separate the iron with a magnet – you can try through the wall of the tube.",
          vi: "4–5. Để ống nguội, rồi thử tách sắt bằng nam châm – có thể thử qua thành ống." }
      ], ideas: [4] },
      { vz: 4 },
      { q: [
        { en: "Describe what (a) the mixture of iron and sulfur and (b) the iron sulfide look like.",
          vi: "Mô tả hình dạng bên ngoài của (a) hỗn hợp sắt và lưu huỳnh và (b) iron sulfide." },
        { en: "Can you remove the iron from iron sulfide with a magnet? Explain your answer.",
          vi: "Có tách được sắt ra khỏi iron sulfide bằng nam châm không? Giải thích." }
      ] },

      { h: { en: "Air is a mixture", vi: "Không khí là một hỗn hợp" } },
      { key: { en: "Something **pure** is just one substance. A mixture is not pure – and ==air is a mixture==.",
               vi: "Một thứ **tinh khiết (pure)** chỉ gồm một chất. Hỗn hợp thì không tinh khiết – và ==không khí là một hỗn hợp==." }, ideas: [5] },
      { pts: [
        { en: "Mixing iron and sulfur makes a mixture of two elements.",
          vi: "Trộn sắt với lưu huỳnh tạo ra hỗn hợp của hai nguyên tố." },
        { en: "Pure water contains only water, with nothing else mixed in.",
          vi: "Nước tinh khiết chỉ có nước, không lẫn chất nào khác." },
        { en: "A mixture has different kinds of particle mixed together: elements, compounds, or both.",
          vi: "Hỗn hợp có nhiều loại hạt trộn lẫn: các nguyên tố, các hợp chất, hoặc cả hai." },
        { en: "Mixtures can be solids, liquids or gases.",
          vi: "Hỗn hợp có thể là chất rắn, chất lỏng hay chất khí." }
      ], ideas: [5] },
      { vz: 5 },
      { pts: [
        { en: "Air is a mixture of several elements and compounds: nitrogen, oxygen, carbon dioxide, water vapour and a little of other gases.",
          vi: "Không khí là hỗn hợp của nhiều nguyên tố và hợp chất: nitrogen, oxygen, carbon dioxide, hơi nước và một ít khí khác." },
        { en: "==78% nitrogen, 21% oxygen==, and 1% carbon dioxide, argon, water vapour and other gases.",
          vi: "==78% nitrogen, 21% oxygen==, và 1% carbon dioxide, argon, hơi nước và các khí khác." }
      ], ideas: [6] },
      { fig: { svg: figAirPie, caption: { en: "What air is made of", vi: "Thành phần của không khí" } } },
      { pts: [
        { en: "The **composition** of air – what it is made of – keeps changing.",
          vi: "**Thành phần (composition)** của không khí – những gì tạo nên nó – luôn thay đổi." },
        { en: "The amount of water vapour changes all the time with the weather.",
          vi: "Lượng hơi nước thay đổi liên tục theo thời tiết." },
        { en: "**Natural emissions** change it too: animals and plants give out carbon dioxide when they respire.",
          vi: "**Phát thải tự nhiên (natural emissions)** cũng làm nó thay đổi: động vật và thực vật thải carbon dioxide khi hô hấp." },
        { en: "Plants also take carbon dioxide out of the air to make their food.",
          vi: "Thực vật cũng lấy carbon dioxide từ không khí để tạo thức ăn." },
        { en: "Human activity: ==burning fossil fuels adds carbon dioxide==, and other pollution changes the air too.",
          vi: "Hoạt động của con người: ==đốt nhiên liệu hoá thạch làm tăng carbon dioxide==, và các ô nhiễm khác cũng làm không khí thay đổi." },
        { en: "Over millions of years the air has changed: at one time there was much less oxygen.",
          vi: "Qua hàng triệu năm, không khí đã thay đổi: có thời kì lượng oxygen ít hơn nhiều." }
      ], ideas: [7] },
      { vz: 7 },
      { pts: [
        { en: "A particle diagram of air: red circles are oxygen atoms, black carbon, blue nitrogen and white hydrogen.",
          vi: "Sơ đồ hạt của không khí: hình tròn đỏ là nguyên tử oxygen, đen là carbon, xanh là nitrogen, trắng là hydrogen." },
        { en: "It shows particles of nitrogen, oxygen, carbon dioxide and water, all mixed together.",
          vi: "Sơ đồ có các hạt nitrogen, oxygen, carbon dioxide và nước, trộn lẫn với nhau." }
      ], ideas: [8] },
      { fig: { svg: figAir, wide: true, caption: { en: "Air: a mixture of several elements and compounds", vi: "Không khí: hỗn hợp của nhiều nguyên tố và hợp chất" } } },
      { q: [
        { en: "Which is the most common element in air?", vi: "Nguyên tố nào phổ biến nhất trong không khí?" },
        { en: "How many different kinds of substance are shown in the diagram?", vi: "Sơ đồ có bao nhiêu loại chất khác nhau?" },
        { en: "Which is the least common compound in this sample of air?", vi: "Hợp chất nào ít nhất trong mẫu không khí này?" }
      ] },

      { h: { en: "Mineral water is a mixture", vi: "Nước khoáng là một hỗn hợp" } },
      { key: { en: "Mineral water is a solution: ==minerals dissolved in water==.",
               vi: "Nước khoáng là một dung dịch: ==các khoáng chất hoà tan trong nước==." }, ideas: [9] },
      { pts: [
        { en: "The label on the bottle lists many **minerals** – so there is more than just water inside.",
          vi: "Nhãn trên chai ghi nhiều **khoáng chất (mineral)** – vậy bên trong không chỉ có nước." },
        { en: "Example label, in mg per litre: calcium 55, magnesium 19, potassium 1, sodium 24, bicarbonate 248, chloride 37, sulphate 13.",
          vi: "Ví dụ nhãn, tính theo mg mỗi lít: calcium 55, magnesium 19, kali 1, sodium 24, bicarbonate 248, chloride 37, sulphate 13." },
        { en: "Also: nitrate less than 0.1, iron 0, aluminium 0; dry residue at 180 °C: 280; pH at the source: 7.4.",
          vi: "Thêm: nitrate dưới 0,1, sắt 0, nhôm 0; cặn khô ở 180 °C: 280; pH tại nguồn: 7,4." }
      ], ideas: [9] },
      { q: [
        { en: "Look at the label. List the three most abundant minerals in this bottle of mineral water.",
          vi: "Xem nhãn. Liệt kê ba khoáng chất có nhiều nhất trong chai nước khoáng này." }
      ] },

      { h: { en: "Is water really a mixture?", vi: "Nước có thật sự là hỗn hợp không?" } },
      { key: { en: "Evaporate some drinking water to find out ==whether anything else is in it==.",
               vi: "Cho bay hơi một ít nước uống để tìm hiểu ==trong đó còn chất nào khác không==." }, ideas: [10] },
      { pts: [
        { en: "You need the apparatus in the picture: safety spectacles, tongs, an **evaporating basin**, a **pipe-clay triangle**, a tripod and a Bunsen burner.",
          vi: "Cần các dụng cụ trong hình: kính bảo hộ, kẹp gắp, **bát sứ (evaporating basin)**, **tam giác sứ (pipe-clay triangle)**, kiềng ba chân và đèn Bunsen." },
        { en: "Safety: wear safety glasses; the solution may spit in step 2; ==do not touch the basin – use tongs==.",
          vi: "An toàn: đeo kính bảo hộ; dung dịch có thể bắn ra ở bước 2; ==không chạm tay vào bát sứ – dùng kẹp gắp==." },
        { en: "Read the health and safety notes before you start.",
          vi: "Đọc các lưu ý về sức khoẻ và an toàn trước khi bắt đầu." }
      ], ideas: [10] },
      { fig: { svg: figEvaporate, caption: { en: "Evaporating drinking water", vi: "Cho nước uống bay hơi" } } },
      { pts: [
        { en: "1. Put some water in the evaporating basin and heat it until it boils.",
          vi: "1. Cho một ít nước vào bát sứ và đun đến khi sôi." },
        { en: "2. Once it boils, turn the heat down and keep heating gently.",
          vi: "2. Khi nước sôi, vặn nhỏ lửa và tiếp tục đun nhẹ." },
        { en: "3. When some of the water has evaporated (or the solution starts to spit), take it off the heat.",
          vi: "3. Khi một phần nước đã bay hơi (hoặc dung dịch bắt đầu bắn), nhấc ra khỏi lửa." },
        { en: "4. Leave the basin to cool. The rest of the water may take a day or two to evaporate, depending on the temperature.",
          vi: "4. Để bát nguội. Phần nước còn lại có thể mất một hai ngày mới bay hơi hết, tuỳ nhiệt độ." }
      ], ideas: [11] },
      { vz: 11 },
      { q: [
        { en: "Use ideas about particles to explain why the water evaporated.", vi: "Dùng hiểu biết về hạt giải thích vì sao nước bay hơi." },
        { en: "What was left in the evaporating basin? Where did it come from?", vi: "Cái gì còn lại trong bát sứ? Nó từ đâu ra?" },
        { en: "Was the water you used pure, or a mixture of water and other substances? Explain your answer.",
          vi: "Nước em dùng là nước tinh khiết hay hỗn hợp của nước và các chất khác? Giải thích." },
        { en: "Why did you need to wear safety glasses?", vi: "Vì sao em cần đeo kính bảo hộ?" }
      ] }
    ]
  };

  (window.GAME_PAGE = window.GAME_PAGE || []).push({ book: "s7", unit: 2, sections: S2 });
})();

// 🔭 Going further — "Did you know?" cards (one per point of each section's `extend`; BOOKPAGE_GUIDE.md)
(function (pg) {
  const s = pg.sections;
  s["2.1"].extend = [
    { src: 0, icon: "🧽", tag: { en: "Puzzle", vi: "Câu đố" },
      q: { en: "How can a solid sponge be squashed?", vi: "Vì sao miếng bọt biển rắn lại bóp được?" },
      a: { en: "A sponge is full of holes filled with air. Squeeze it and ==the air is pushed out== – the solid part itself is not compressed.",
           vi: "Bọt biển đầy lỗ chứa không khí. Bóp nó thì không khí bị đẩy ra – còn phần rắn thì không hề bị nén." } },
    { src: 1, icon: "⚖️", tag: { en: "Measuring", vi: "Đo lường" },
      q: { en: "Does air weigh anything at all?", vi: "Không khí có khối lượng không?" },
      a: { en: "Yes, a little: ==1 litre of air has a mass of about 1.2 g== at room temperature.",
           vi: "Có, một chút: 1 lít không khí ở nhiệt độ phòng có khối lượng khoảng 1,2 g." } },
    { src: 2, icon: "🔥", tag: { en: "At home", vi: "Ở nhà" },
      q: { en: "What is really inside a cooking-gas cylinder?", vi: "Trong bình gas nấu ăn thật ra chứa gì?" },
      a: { en: "Gas squeezed so hard that ==it turns into a liquid==. When you open the valve it escapes as a gas again.",
           vi: "Khí bị nén mạnh đến mức hoá thành chất lỏng. Khi mở van, nó thoát ra lại thành khí." } },
    { src: 3, icon: "⚡", tag: { en: "Record", vi: "Kỷ lục" },
      q: { en: "Is there a state of matter beyond solid, liquid and gas?", vi: "Ngoài rắn, lỏng, khí còn thể nào khác không?" },
      a: { en: "Yes – ==plasma==. It is found in lightning and in the Sun.",
           vi: "Có – plasma. Nó có trong tia sét và trong Mặt Trời." } },
    { src: 4, icon: "🍲", tag: { en: "Safety", vi: "An toàn" },
      q: { en: "Why does a pressure cooker need a safety valve?", vi: "Vì sao nồi áp suất cần van an toàn?" },
      a: { en: "Gas particles keep hitting the walls of their container: that push is gas pressure. Squeeze a gas and they hit more often, so ==the pressure rises==. Too much can burst a container, so the valve lets some steam out.",
           vi: "Hạt khí liên tục va vào thành bình: lực đẩy đó là áp suất khí. Nén khí lại thì chúng va nhiều hơn nên áp suất tăng. Áp suất quá lớn có thể làm nổ bình, nên van xả bớt hơi nước." } },
    { src: 5, icon: "🛢️", tag: { en: "Kitchen", vi: "Nhà bếp" },
      q: { en: "Why does cooking oil float on water?", vi: "Vì sao dầu ăn nổi trên nước?" },
      a: { en: "Oil is less dense (lighter for the same volume) and does not mix with water, so it floats. ==Denser things sink==: sand falls to the bottom of water.",
           vi: "Dầu nhẹ hơn nước (cùng thể tích thì nhẹ hơn) và không trộn lẫn với nước, nên nổi lên. Vật đặc hơn thì chìm: cát lắng xuống đáy nước." } }
  ];
  s["2.2"].extend = [
    { src: 0, icon: "🌡️", tag: { en: "Lab tip", vi: "Mẹo thí nghiệm" },
      q: { en: "Why does boiling water stop getting hotter?", vi: "Vì sao nước đang sôi không nóng thêm?" },
      a: { en: "Pure ice melts at 0 °C. While water boils it ==stays at about 100 °C==, however long you heat it: the energy is used to turn liquid water into gas.",
           vi: "Nước đá tinh khiết nóng chảy ở 0 °C. Khi sôi, nước giữ ở khoảng 100 °C dù đun bao lâu: năng lượng được dùng để biến nước lỏng thành khí." } },
    { src: 1, icon: "👕", tag: { en: "At home", vi: "Ở nhà" },
      q: { en: "How does washing dry without ever reaching 100 °C?", vi: "Vì sao quần áo khô mà không cần tới 100 °C?" },
      a: { en: "Evaporation happens at ==any temperature==, but only at the surface of a liquid. Boiling happens all through the liquid, at its boiling point.",
           vi: "Sự bay hơi xảy ra ở mọi nhiệt độ, nhưng chỉ ở bề mặt chất lỏng. Sự sôi xảy ra trong toàn bộ chất lỏng, ở nhiệt độ sôi." } },
    { src: 2, icon: "☁️", tag: { en: "Puzzle", vi: "Câu đố" },
      q: { en: "Is the white cloud at a kettle's spout water vapour?", vi: "Làn khói trắng ở vòi ấm có phải là hơi nước?" },
      a: { en: "No – water vapour is invisible. The white 'smoke' is ==countless tiny droplets== that have condensed in the cool air.",
           vi: "Không – hơi nước thì vô hình. “Khói trắng” là vô số giọt nước li ti đã ngưng tụ trong không khí mát." } },
    { src: 3, icon: "⛰️", tag: { en: "Vietnam", vi: "Việt Nam" },
      q: { en: "Does water boil at 100 °C on top of Fansipan?", vi: "Trên đỉnh Fansipan nước có sôi ở 100 °C?" },
      a: { en: "No. At about 3100 m the air is thinner, so water ==boils at about 90 °C==.",
           vi: "Không. Ở độ cao khoảng 3100 m, không khí loãng hơn nên nước sôi ở khoảng 90 °C." } },
    { src: 4, icon: "🧂", tag: { en: "Roads", vi: "Đường sá" },
      q: { en: "Why do cold countries spread salt on icy roads?", vi: "Vì sao xứ lạnh rải muối lên đường đóng băng?" },
      a: { en: "Ice made from salty water melts ==below 0 °C== – the more salt, the lower the melting point. So the ice melts; sand mixed in helps tyres grip (more friction).",
           vi: "Nước đá từ nước muối nóng chảy dưới 0 °C – càng nhiều muối, nhiệt độ nóng chảy càng thấp. Nên băng tan; cát trộn kèm giúp lốp xe bám đường hơn (ma sát lớn hơn)." } }
  ];
  s["2.3"].extend = [
    { src: 0, icon: "🔍", tag: { en: "Particles", vi: "Hạt" },
      q: { en: "When a solid expands, do its particles get bigger?", vi: "Chất rắn nở ra thì các hạt có to lên không?" },
      a: { en: "No – each particle stays the same size; ==only the gaps grow==. In a change of state the particles stay the same too: ice, water and water vapour are all water particles.",
           vi: "Không – mỗi hạt giữ nguyên kích thước; chỉ khoảng cách giữa chúng lớn lên. Khi chuyển thể, hạt cũng không đổi: nước đá, nước lỏng và hơi nước đều là hạt nước." } },
    { src: 1, icon: "🚆", tag: { en: "Engineering", vi: "Kỹ thuật" },
      q: { en: "Why do railway tracks have small gaps?", vi: "Vì sao đường ray có những khe hở nhỏ?" },
      a: { en: "On hot days steel tracks and bridges expand. The gaps ==give them room to expand== without buckling.",
           vi: "Ngày nắng nóng, đường ray và cầu thép nở ra. Khe hở cho chúng chỗ để nở mà không bị cong vênh." } },
    { src: 2, icon: "💦", tag: { en: "Vietnam", vi: "Việt Nam" },
      q: { en: "Why do floors get wet in damp 'nồm' weather?", vi: "Vì sao trời nồm thì sàn nhà ướt?" },
      a: { en: "Warm air full of water vapour meets floors and walls that are still cold, so ==the vapour condenses== into water on them.",
           vi: "Không khí ấm chứa nhiều hơi nước gặp sàn và tường còn lạnh, nên hơi nước ngưng tụ thành nước trên đó." } },
    { src: 3, icon: "🧊", tag: { en: "Strange but true", vi: "Lạ mà thật" },
      q: { en: "Why can a full glass bottle of water crack in a freezer?", vi: "Vì sao chai thủy tinh đầy nước có thể nứt trong ngăn đá?" },
      a: { en: "Water is unusual: it ==expands when it freezes==, so ice takes up more space (and floats). Most substances, like candle wax, shrink a little when they freeze.",
           vi: "Nước rất đặc biệt: nó nở ra khi đông đặc, nên nước đá chiếm nhiều chỗ hơn (và nổi lên). Phần lớn chất khác, như sáp nến, co lại một chút khi đông đặc." } }
  ];
  s["2.4"].extend = [
    { src: 0, icon: "🌊", tag: { en: "Earth", vi: "Trái Đất" },
      q: { en: "How much of Earth's water can we drink?", vi: "Bao nhiêu nước trên Trái Đất ta uống được?" },
      a: { en: "About ==97% is salt water== in the seas and oceans. The fresh water people can use is only a very small part.",
           vi: "Khoảng 97% là nước mặn ở biển và đại dương. Nước ngọt con người dùng được chỉ là một phần rất nhỏ." } },
    { src: 1, icon: "🏙️", tag: { en: "Vietnam", vi: "Việt Nam" },
      q: { en: "Why do city streets flood so quickly after heavy rain?", vi: "Vì sao phố xá ngập rất nhanh sau mưa lớn?" },
      a: { en: "Concrete and asphalt stop rain soaking in, so ==surface run-off increases== – as in Hanoi and Ho Chi Minh City.",
           vi: "Bê tông và nhựa đường ngăn nước mưa thấm xuống, nên dòng chảy mặt tăng – như ở Hà Nội và TP. Hồ Chí Minh." } },
    { src: 2, icon: "🧊", tag: { en: "Weather", vi: "Thời tiết" },
      q: { en: "How do hailstones form?", vi: "Mưa đá hình thành thế nào?" },
      a: { en: "In thunderclouds, strong winds push droplets up into very cold air, where they ==freeze in layers== until heavy enough to fall. In Vietnam hail is common in the northern mountains when the seasons change.",
           vi: "Trong mây dông, gió mạnh đẩy giọt nước lên vùng rất lạnh, chúng đóng băng thành từng lớp cho đến khi đủ nặng để rơi. Ở Việt Nam, mưa đá hay gặp ở vùng núi phía Bắc lúc giao mùa." } }
  ];
  s["2.5"].extend = [
    { src: 0, icon: "📜", tag: { en: "Words", vi: "Từ ngữ" },
      q: { en: "Why is iron's symbol Fe?", vi: "Vì sao kí hiệu của sắt là Fe?" },
      a: { en: "Many symbols come from Latin names: ==Fe from ferrum== (iron), K from kalium (potassium), Cu from cuprum (copper).",
           vi: "Nhiều kí hiệu lấy từ tên Latin: Fe từ ferrum (sắt), K từ kalium (kali), Cu từ cuprum (đồng)." } },
    { src: 1, icon: "🗓️", tag: { en: "History", vi: "Lịch sử" },
      q: { en: "Who published the first Periodic Table?", vi: "Ai công bố bảng tuần hoàn đầu tiên?" },
      a: { en: "The Russian chemist ==Dmitri Mendeleev, in 1869==. He even left gaps for elements nobody had discovered yet.",
           vi: "Nhà hoá học Nga Dmitri Mendeleev, năm 1869. Ông còn để trống chỗ cho những nguyên tố chưa ai tìm ra." } },
    { src: 2, icon: "🎈", tag: { en: "Elements", vi: "Nguyên tố" },
      q: { en: "Which are the six elements whose atoms stay apart?", vi: "Sáu nguyên tố có nguyên tử tách rời là những nguyên tố nào?" },
      a: { en: "The ==noble gases==: helium, neon, argon, krypton, xenon and radon.",
           vi: "Các khí hiếm: helium, neon, argon, krypton, xenon và radon." } },
    { src: 3, icon: "⚛️", tag: { en: "Inside atoms", vi: "Bên trong nguyên tử" },
      q: { en: "Is an atom made of even smaller pieces?", vi: "Nguyên tử có gồm những phần nhỏ hơn nữa không?" },
      a: { en: "Yes – three kinds: ==protons (charge +1), neutrons (no charge) and electrons (charge −1)==.",
           vi: "Có – ba loại: proton (điện tích +1), neutron (không mang điện) và electron (điện tích −1)." } },
    { src: 4, icon: "🎯", tag: { en: "Inside atoms", vi: "Bên trong nguyên tử" },
      q: { en: "Where are protons, neutrons and electrons found?", vi: "Proton, neutron và electron nằm ở đâu?" },
      a: { en: "Protons and neutrons are in the ==nucleus== at the centre of the atom; electrons move around the nucleus.",
           vi: "Proton và neutron nằm trong hạt nhân ở tâm nguyên tử; electron chuyển động quanh hạt nhân." } },
    { src: 5, icon: "🔭", tag: { en: "History", vi: "Lịch sử" },
      q: { en: "What did Rutherford discover about atoms in 1911?", vi: "Năm 1911, Rutherford phát hiện gì về nguyên tử?" },
      a: { en: "A tiny, dense, positive nucleus sits at the centre, electrons move around it, and ==most of an atom is empty space==. In KHTN 7 you meet the Rutherford–Bohr model, with electrons in shells.",
           vi: "Ở tâm là hạt nhân rất nhỏ, đặc, mang điện dương; electron chuyển động quanh nó; phần lớn nguyên tử là khoảng trống. Trong KHTN 7 em sẽ học mô hình Rutherford–Bohr, electron xếp thành các lớp." } },
    { src: 6, icon: "➕", tag: { en: "Inside atoms", vi: "Bên trong nguyên tử" },
      q: { en: "Why does an atom have no overall charge?", vi: "Vì sao nguyên tử không mang điện?" },
      a: { en: "It has ==the same number of protons and electrons==, so the +1 and −1 charges cancel out.",
           vi: "Nó có số proton bằng số electron, nên các điện tích +1 và −1 triệt tiêu nhau." } },
    { src: 7, icon: "🧱", tag: { en: "Elements", vi: "Nguyên tố" },
      q: { en: "Can an element be broken into something simpler?", vi: "Có thể tách nguyên tố thành chất đơn giản hơn không?" },
      a: { en: "No – it is ==the simplest kind of pure substance==; no chemical reaction can break it down. Each element has a name, a symbol and its own box in the Periodic Table.",
           vi: "Không – nó là loại chất tinh khiết đơn giản nhất; không phản ứng hoá học nào phân tách được. Mỗi nguyên tố có tên, kí hiệu và ô riêng trong bảng tuần hoàn." } },
    { src: 8, icon: "🗺️", tag: { en: "Table map", vi: "Bản đồ bảng" },
      q: { en: "Where are the metals, and which ones fizz in water?", vi: "Kim loại ở đâu, và loại nào sủi bọt trong nước?" },
      a: { en: "Metals are left and middle, non-metals top right. Group 1 (lithium, sodium, potassium…) are ==alkali metals==: soft, fizzing in water, more reactive further down. The middle block (iron, copper, zinc) is far less reactive. The last column, Group 0, is the noble gases.",
           vi: "Kim loại ở bên trái và giữa, phi kim ở góc trên bên phải. Nhóm 1 (lithium, sodium, kali…) là kim loại kiềm: mềm, sủi bọt trong nước, càng xuống càng mạnh. Khối giữa (sắt, đồng, kẽm) kém hoạt động hơn nhiều. Cột cuối, nhóm 0, là các khí hiếm." } },
    { src: 9, icon: "🎵", tag: { en: "History", vi: "Lịch sử" },
      q: { en: "What did music have to do with the first Periodic Table?", vi: "Âm nhạc liên quan gì đến bảng tuần hoàn đầu tiên?" },
      a: { en: "In 1866 John Newlands saw that every eighth element was like the first, like ==notes in an octave==, but few chemists believed him. Mendeleev (1869) left gaps for unknown elements. Today the table is in order of atomic number (number of protons).",
           vi: "Năm 1866 John Newlands thấy cứ nguyên tố thứ tám lại giống nguyên tố thứ nhất, như các nốt trong quãng tám, nhưng ít ai tin ông. Mendeleev (1869) để trống chỗ cho nguyên tố chưa biết. Ngày nay bảng xếp theo số hiệu nguyên tử (số proton)." } },
    { src: 10, icon: "🏛️", tag: { en: "Words", vi: "Từ ngữ" },
      q: { en: "Why is sodium written Na, not So?", vi: "Vì sao sodium viết là Na chứ không phải So?" },
      a: { en: "Some symbols come from Latin names, so they do not match the English name: ==Na from natrium== (sodium), K from kalium (potassium), Fe from ferrum (iron).",
           vi: "Một số kí hiệu lấy từ tên Latin nên không khớp tên tiếng Anh: Na từ natrium (sodium), K từ kalium (kali), Fe từ ferrum (sắt)." } }
  ];
  s["2.6"].extend = [
    { src: 0, icon: "🧂", tag: { en: "Chemistry", vi: "Hoá học" },
      q: { en: "How can two dangerous elements make safe table salt?", vi: "Sao hai nguyên tố nguy hiểm lại tạo ra muối ăn an toàn?" },
      a: { en: "Sodium is a soft metal that reacts violently with water; chlorine is a poisonous yellow-green gas. ==Bonded together they make salt== – a compound with totally new properties.",
           vi: "Sodium là kim loại mềm phản ứng dữ dội với nước; chlorine là khí độc màu vàng lục. Liên kết với nhau chúng tạo ra muối ăn – hợp chất có tính chất hoàn toàn mới." } },
    { src: 1, icon: "☀️", tag: { en: "Vietnam", vi: "Việt Nam" },
      q: { en: "How is salt made at Sa Huỳnh or Bạc Liêu?", vi: "Muối ở Sa Huỳnh hay Bạc Liêu được làm thế nào?" },
      a: { en: "Sea water is let into salt fields and ==the sun evaporates the water==, leaving mostly sodium chloride behind.",
           vi: "Nước biển được dẫn vào ruộng muối, nắng làm nước bay hơi, để lại chủ yếu là sodium chloride." } },
    { src: 2, icon: "⚠️", tag: { en: "Safety", vi: "An toàn" },
      q: { en: "Why should you never burn charcoal in a closed room?", vi: "Vì sao không bao giờ đốt than trong phòng kín?" },
      a: { en: "Charcoal burning without enough air makes carbon monoxide (CO): ==a poisonous gas with no colour or smell==.",
           vi: "Than cháy thiếu không khí tạo ra carbon monoxide (CO): khí độc không màu, không mùi." } },
    { src: 3, icon: "🔷", tag: { en: "Particles", vi: "Hạt" },
      q: { en: "Does salt come in little sodium–chlorine pairs?", vi: "Muối có gồm từng cặp sodium–chlorine nhỏ không?" },
      a: { en: "No. In sodium chloride the sodium and chlorine atoms ==alternate in one huge crystal lattice==, not separate pairs.",
           vi: "Không. Trong sodium chloride, nguyên tử sodium và chlorine xếp xen kẽ trong một mạng tinh thể khổng lồ, không thành từng cặp riêng." } }
  ];
  s["2.7"].extend = [
    { src: 0, icon: "🧲", tag: { en: "Coming up", vi: "Sắp học" },
      q: { en: "How do we pull a mixture apart?", vi: "Tách các chất trong hỗn hợp bằng cách nào?" },
      a: { en: "Use their different properties: ==a magnet== for iron, filtering for insoluble solids, evaporating for dissolved solids. You will study this in Unit 5.",
           vi: "Dựa vào tính chất khác nhau: nam châm để lấy sắt, lọc để tách chất rắn không tan, cho bay hơi để lấy chất rắn đã tan. Em sẽ học ở Bài 5." } },
    { src: 1, icon: "🚰", tag: { en: "Vietnam", vi: "Việt Nam" },
      q: { en: "Why does some well water smell of metal and turn yellow?", vi: "Vì sao nước giếng có mùi kim loại và ngả vàng?" },
      a: { en: "In many parts of Vietnam well water contains ==dissolved iron==. People run it through sand and gravel filters to remove some of it.",
           vi: "Ở nhiều nơi tại Việt Nam, nước giếng có sắt hoà tan. Người ta cho nước chảy qua bể lọc cát, sỏi để loại bớt." } },
    { src: 2, icon: "📈", tag: { en: "Climate", vi: "Khí hậu" },
      q: { en: "How much has the carbon dioxide in air gone up?", vi: "Carbon dioxide trong không khí đã tăng bao nhiêu?" },
      a: { en: "From about 280 parts per million before 1800 to ==over 420 parts per million today==, mainly from burning fossil fuels.",
           vi: "Từ khoảng 280 phần triệu trước năm 1800 lên hơn 420 phần triệu ngày nay, chủ yếu do đốt nhiên liệu hoá thạch." } },
    { src: 3, icon: "🔗", tag: { en: "Compounds", vi: "Hợp chất" },
      q: { en: "Why can't a magnet get the iron out of iron sulfide?", vi: "Vì sao nam châm không hút được sắt ra khỏi iron sulfide?" },
      a: { en: "In the compound ==the iron atoms are bonded to sulfur atoms==, and iron sulfide is not magnetic.",
           vi: "Trong hợp chất, nguyên tử sắt đã liên kết với nguyên tử lưu huỳnh, và iron sulfide không bị nam châm hút." } },
    { src: 4, icon: "🚲", tag: { en: "At home", vi: "Ở nhà" },
      q: { en: "What makes iron rust, and how do we stop it?", vi: "Điều gì làm sắt gỉ, và ngăn nó thế nào?" },
      a: { en: "Iron and steel rust when ==both water and oxygen== reach them. Paint, oil, grease or wax keeps them away. Only iron and steel rust; copper, tin, zinc and gold do not (though some tarnish).",
           vi: "Sắt và thép bị gỉ khi có cả nước và oxygen. Sơn, dầu, mỡ hay sáp ngăn chúng tiếp xúc. Chỉ sắt và thép bị gỉ; đồng, thiếc, kẽm, vàng không gỉ (dù có thể bị xỉn màu)." } },
    { src: 5, icon: "🎨", tag: { en: "Solvents", vi: "Dung môi" },
      q: { en: "How do you clean oil paint off a brush?", vi: "Làm sạch sơn dầu trên cọ bằng cách nào?" },
      a: { en: "Oil paint and grease will not dissolve in water, but they ==dissolve in another solvent==, such as white spirit.",
           vi: "Sơn dầu và mỡ không tan trong nước, nhưng tan trong dung môi khác, như xăng thơm (white spirit)." } },
    { src: 6, icon: "🥄", tag: { en: "Kitchen", vi: "Nhà bếp" },
      q: { en: "How can you make sugar dissolve faster?", vi: "Làm sao cho đường tan nhanh hơn?" },
      a: { en: "Stir it, use warmer water, or crush it into smaller pieces: the water particles then ==hit the solid more often and faster==.",
           vi: "Khuấy, dùng nước ấm hơn, hoặc nghiền nhỏ: khi đó các hạt nước va vào chất rắn nhiều hơn và nhanh hơn." } }
  ];
})((window.GAME_PAGE || []).find(function (p) { return p.book === "s7" && p.unit === 2; }));

// 📖 Book pages — Unit 4 Ecosystems (Science 8). Format: BOOKPAGE_GUIDE.md
// Our own wording of Learner's Book pages 126–151; diagrams drawn for this game after the book's food web,
// DDT concentration diagram, apparatus pictures and photographs (redrawn as simple labelled drawings).
(function () {
  // ---------- small SVG helpers (plain shapes; every label is <text data-vi>) ----------
  var INK = "stroke=\"currentColor\"";
  var r1 = function (v) { return Math.round(v * 10) / 10; };
  function svg(vb, body) {
    return "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"" + vb + "\" font-family=\"sans-serif\" font-size=\"10\">" + body + "</svg>";
  }
  // a label: o.a = anchor (middle by default), o.w = bold, o.s = font size, o.c = colour
  function t(x, y, en, vi, o) {
    o = o || {};
    return "<text x=\"" + x + "\" y=\"" + y + "\" text-anchor=\"" + (o.a || "middle") + "\" fill=\"" + (o.c || "currentColor") + "\"" +
      (o.w ? " font-weight=\"bold\"" : "") + (o.s ? " font-size=\"" + o.s + "\"" : "") + " data-vi=\"" + vi + "\">" + en + "</text>";
  }
  // leader line from a part (x1,y1) to a label at (x2,y2); a = start | end | above | below
  function lab(x1, y1, x2, y2, en, vi, a) {
    var tx = x2, ty = y2 + 3.5, anchor = a || "start";
    if (anchor === "start") tx = x2 + 3;
    if (anchor === "end") tx = x2 - 3;
    if (anchor === "above") { anchor = "middle"; ty = y2 - 3; }
    if (anchor === "below") { anchor = "middle"; ty = y2 + 11; }
    return "<line x1=\"" + x1 + "\" y1=\"" + y1 + "\" x2=\"" + x2 + "\" y2=\"" + y2 + "\" " + INK + " stroke-width=\"0.7\"/>" +
      "<circle cx=\"" + x1 + "\" cy=\"" + y1 + "\" r=\"1.3\" fill=\"currentColor\"/>" + t(tx, ty, en, vi, { a: anchor });
  }
  // an arrow with a head at (x2, y2)
  function arr(x1, y1, x2, y2, c, w) {
    c = c || "currentColor";
    var a = Math.atan2(y2 - y1, x2 - x1), h = 6;
    var p1 = [r1(x2 - h * Math.cos(a - 0.45)), r1(y2 - h * Math.sin(a - 0.45))], p2 = [r1(x2 - h * Math.cos(a + 0.45)), r1(y2 - h * Math.sin(a + 0.45))];
    return "<line x1=\"" + r1(x1) + "\" y1=\"" + r1(y1) + "\" x2=\"" + r1(x2) + "\" y2=\"" + r1(y2) + "\" stroke=\"" + c + "\" stroke-width=\"" + (w || 1.1) + "\"/>" +
      "<path d=\"M" + p1[0] + " " + p1[1] + " L" + r1(x2) + " " + r1(y2) + " L" + p2[0] + " " + p2[1] + " Z\" fill=\"" + c + "\" stroke=\"" + c + "\" stroke-width=\"0.6\"/>";
  }
  // a rounded box with one or two lines of text (centre cx, cy)
  function box(cx, cy, w, hgt, lines, fill) {
    var s = "<rect x=\"" + (cx - w / 2) + "\" y=\"" + (cy - hgt / 2) + "\" width=\"" + w + "\" height=\"" + hgt + "\" rx=\"4\" fill=\"" + (fill || "#fdf3dc") + "\" " + INK + " stroke-width=\"0.7\"/>";
    var n = lines.length, y0 = cy - (n - 1) * 5.5 + 3.5;
    lines.forEach(function (l, i) { s += t(cx, y0 + i * 11, l[0], l[1], { w: l[2] ? 1 : 0, s: l[3] }); });
    return s;
  }
  // an arrow between two boxes (centres a, b; half sizes ha, hb = [hw, hh]), cut at the box edges
  function link(a, ha, b, hb, c) {
    var dx = b[0] - a[0], dy = b[1] - a[1];
    var cut = function (h) { return Math.min(dx ? h[0] / Math.abs(dx) : 9, dy ? h[1] / Math.abs(dy) : 9); };
    var s0 = cut(ha) + 0.02, s1 = 1 - cut(hb) - 0.03;
    return arr(a[0] + dx * s0, a[1] + dy * s0, a[0] + dx * s1, a[1] + dy * s1, c);
  }
  function el(cx, cy, rx, ry, fill, extra) {
    return "<ellipse cx=\"" + cx + "\" cy=\"" + cy + "\" rx=\"" + rx + "\" ry=\"" + ry + "\" fill=\"" + fill + "\" " + INK + " stroke-width=\"0.6\"" + (extra || "") + "/>";
  }
  function circ(cx, cy, r, fill, extra) {
    return "<circle cx=\"" + cx + "\" cy=\"" + cy + "\" r=\"" + r + "\" fill=\"" + fill + "\"" + (extra || " " + INK + " stroke-width=\"0.6\"") + "/>";
  }
  function path(d, fill, sw, extra) {
    var own = /\sstroke=/.test(extra || "");
    return "<path d=\"" + d + "\" fill=\"" + (fill || "none") + "\"" + (own ? "" : " " + INK) + " stroke-width=\"" + (sw || 0.7) + "\"" + (extra || "") + "/>";
  }
  function rect(x, y, w, h, fill, extra) {
    return "<rect x=\"" + x + "\" y=\"" + y + "\" width=\"" + w + "\" height=\"" + h + "\" fill=\"" + fill + "\"" + (extra || "") + "/>";
  }
  var SOIL = "#e6cc9f", CACTUS = "#6fa86b", LEAF = "#7cc47a", WATER = "#cfe8f5", MUD = "#b98d5e", ICE = "#f4fbff";
  // a small fish facing right (or left with flip)
  function fish(x, y, s, fill, flip) {
    var k = flip ? -1 : 1;
    return path("M" + x + " " + y + " q" + (k * 7 * s) + " " + (-5 * s) + " " + (k * 14 * s) + " 0 q" + (-k * 7 * s) + " " + (5 * s) + " " + (-k * 14 * s) + " 0 Z", fill || "#f0a030", 0.6) +
      path("M" + x + " " + y + " l" + (-k * 5 * s) + " " + (-4 * s) + " v" + (8 * s) + " Z", fill || "#f0a030", 0.6);
  }
  // a saguaro: trunk from (x, top) to (x, base), one arm each side
  function saguaro(x, top, base, w) {
    var hw = w / 2;
    return path("M" + (x - hw) + " " + base + " V" + (top + hw) + " a" + hw + " " + hw + " 0 0 1 " + w + " 0 V" + base + " Z", CACTUS, 0.8) +
      path("M" + (x - hw) + " " + (top + 55) + " h-12 a5 5 0 0 1 -5 -5 v-22 a5 5 0 0 1 10 0 v17 h7", CACTUS, 0.8) +
      path("M" + (x + hw) + " " + (top + 40) + " h12 a5 5 0 0 0 5 -5 v-18 a5 5 0 0 0 -10 0 v13 h-7", CACTUS, 0.8) +
      "<path d=\"M" + (x - 3) + " " + (top + 8) + " V" + (base - 2) + " M" + (x + 3) + " " + (top + 8) + " V" + (base - 2) + "\" stroke=\"#3f7a3f\" stroke-width=\"0.6\"/>";
  }

  // ---------- 4.1 The Sonoran Desert ----------
  var figSaguaro = svg("0 0 350 200",
    rect(0, 150, 350, 50, SOIL) + "<line x1=\"0\" y1=\"150\" x2=\"350\" y2=\"150\" " + INK + " stroke-width=\"0.8\"/>" +
    path("M105 150 C80 156 50 158 12 160 M105 150 C88 162 60 168 30 172 M105 150 C130 158 165 158 205 161 M105 150 C125 163 150 168 178 173 M105 150 v10", "none", 1.4, " stroke-linecap=\"round\"") +
    saguaro(105, 34, 150, 22) +
    el(108, 86, 4, 6, "#3b2a1a") +
    // teddy bear cholla with a cactus wren nest
    "<g>" + circ(262, 118, 26, "#c9d98a") + circ(244, 106, 14, "#d3e09a") + circ(282, 104, 15, "#d3e09a") + circ(262, 92, 14, "#dbe6a6") +
    "<path d=\"M240 96 l-5 -4 M250 88 l-2 -6 M268 82 l2 -6 M284 92 l5 -4 M292 112 l6 0 M236 118 l-6 0 M246 134 l-4 5 M280 136 l4 5\" stroke=\"currentColor\" stroke-width=\"0.6\"/>" +
    "<rect x=\"258\" y=\"140\" width=\"8\" height=\"10\" fill=\"#8a6a3c\"/></g>" +
    el(262, 110, 9, 6, "#a57a45") + circ(262, 109, 3.2, "#4a3420") +
    lab(116, 46, 150, 26, "saguaro cactus", "cây xương rồng saguaro") +
    lab(108, 86, 150, 60, "nest hole of a Gila woodpecker", "lỗ tổ của chim gõ kiến Gila", "start") +
    lab(270, 80, 290, 78, "teddy bear", "xương rồng", "start") + t(293, 92, "cholla", "cholla", { a: "start" }) +
    lab(254, 112, 205, 128, "cactus wren nest", "tổ chim hồng tước", "end") +
    lab(30, 171, 40, 182, "roots spread wide, just under the soil", "rễ lan rộng ngay dưới mặt đất", "start") +
    t(344, 196, "soil", "đất", { a: "end", s: 9 }));

  var figRain = svg("0 0 340 150",
    // panel 1: insect at a flower
    "<line x1=\"55\" y1=\"118\" x2=\"55\" y2=\"66\" stroke=\"#3f7a3f\" stroke-width=\"2\"/>" + el(46, 96, 8, 3.5, LEAF) +
    el(55, 48, 6, 9, "#f2a7c3") + el(55, 72, 6, 9, "#f2a7c3") + el(43, 60, 9, 6, "#f2a7c3") + el(67, 60, 9, 6, "#f2a7c3") + circ(55, 60, 6, "#f6d34a") +
    el(78, 40, 8, 5, "#f2c230") + el(76, 34, 5, 3, "#ffffff", " opacity=\"0.8\"") + "<path d=\"M75 37 v6 M79 36 v7\" stroke=\"#3a2a10\" stroke-width=\"1.2\"/>" +
    circ(71, 50, 1.2, "#e0a800", " ") + circ(66, 54, 1.2, "#e0a800", " ") +
    t(55, 132, "insects feed on nectar", "côn trùng ăn mật hoa", { s: 9 }) + t(55, 143, "and pollen", "và hạt phấn", { s: 9 }) +
    // panel 2: bat at an agave flower at night
    rect(115, 4, 110, 112, "#2c3557", " rx=\"6\"") + circ(205, 18, 6, "#f3efc8", " ") +
    path("M150 116 l12 -26 l6 26 Z M166 116 l14 -24 l4 24 Z M182 116 l18 -20 l-2 20 Z", "#7aa18a", 0.6) +
    "<line x1=\"176\" y1=\"100\" x2=\"176\" y2=\"44\" stroke=\"#9a8a50\" stroke-width=\"2\"/>" +
    circ(176, 40, 7, "#f1d36b") + circ(168, 46, 4, "#f1d36b") + circ(184, 46, 4, "#f1d36b") +
    path("M140 46 q8 -10 14 -2 q4 -6 8 0 q-6 2 -8 8 q-6 -6 -14 -6 Z", "#8b8f9a", 0.6) +
    t(170, 132, "bats drink agave", "dơi hút mật hoa", { s: 9 }) + t(170, 143, "nectar at night", "cây thùa vào ban đêm", { s: 9 }) +
    // panel 3: ants carry seeds into their nest
    rect(230, 96, 110, 22, SOIL) + "<line x1=\"230\" y1=\"96\" x2=\"340\" y2=\"96\" " + INK + " stroke-width=\"0.7\"/>" +
    path("M300 96 q8 -8 16 0", "#d8b984", 0.7) + el(308, 108, 10, 5, "#c9a56b") + el(305, 108, 2, 1.4, "#7a4a1a") + el(311, 109, 2, 1.4, "#7a4a1a") +
    el(250, 92, 4, 2.4, "#3a2416") + el(256, 92, 3, 2, "#3a2416") + el(262, 88, 2.4, 1.6, "#9a6a2a") +
    el(276, 92, 4, 2.4, "#3a2416") + el(282, 92, 3, 2, "#3a2416") + el(288, 88, 2.4, 1.6, "#9a6a2a") +
    arr(290, 82, 302, 86) +
    t(285, 132, "ants store seeds", "kiến trữ hạt", { s: 9 }) + t(285, 143, "in their nests", "trong tổ", { s: 9 }));

  var factors = [
    [170, 20, "Light", "Ánh sáng", "for photosynthesis", "cho quang hợp"],
    [285, 70, "Temperature", "Nhiệt độ", "hot day, cool night", "ngày nóng, đêm mát"],
    [255, 165, "Soil", "Đất", "minerals, nest material", "khoáng, vật liệu làm tổ"],
    [85, 165, "Water", "Nước", "keeps cells alive", "giữ tế bào sống"],
    [55, 70, "Air", "Không khí", "carbon dioxide, oxygen", "carbon dioxide, oxygen"]
  ];
  var figFactors = svg("0 0 340 190",
    factors.map(function (f) { return link([170, 95], [40, 40], [f[0], f[1]], [52, 16], "#b4532f") + link([f[0], f[1]], [52, 16], [170, 95], [40, 40], "#2a8a8a"); }).join("") +
    circ(170, 95, 36, "#e3f2dc") + t(170, 92, "desert", "sinh vật", { w: 1 }) + t(170, 104, "organisms", "sa mạc", { w: 1 }) +
    factors.map(function (f) { return box(f[0], f[1], 104, 30, [[f[2], f[3], 1], [f[4], f[5], 0, 8.5]], "#fdf3dc"); }).join(""));

  // the book's Sonoran food web: name, Vietnamese, x, y, plant?
  var web = {
    hawk: ["red-tailed hawk", "diều hâu đuôi đỏ", 170, 22], snake: ["rattlesnake", "rắn đuôi chuông", 80, 72],
    lizard: ["collared lizard", "thằn lằn cổ khoang", 265, 92], rat: ["kangaroo rat", "chuột kangaroo", 70, 142],
    hopper: ["grasshopper", "châu chấu", 270, 148], pear: ["prickly pear cactus", "xương rồng lê gai", 140, 204, 1],
    brush: ["brittlebrush", "cây brittlebrush", 275, 204, 1]
  };
  var HW = [44, 10];
  function webLink(a, b) { return link([web[a][2], web[a][3]], HW, [web[b][2], web[b][3]], HW, "#b4532f"); }
  var figWeb = svg("0 0 340 220",
    webLink("pear", "rat") + webLink("pear", "hopper") + webLink("brush", "rat") + webLink("brush", "hopper") +
    webLink("rat", "snake") + webLink("hopper", "lizard") + webLink("lizard", "snake") + webLink("snake", "hawk") + webLink("lizard", "hawk") +
    path("M40 132 C10 90 40 30 120 22", "none", 1.1, " stroke=\"#b4532f\"") + arr(112, 23.5, 124, 22, "#b4532f") +
    Object.keys(web).map(function (k) { var n = web[k]; return box(n[2], n[3], 88, 20, [[n[0], n[1]]], n[4] ? "#dff0d4" : "#fdf3dc"); }).join(""));

  var figHabitats = svg("0 0 340 210",
    rect(0, 150, 340, 60, SOIL) + "<line x1=\"0\" y1=\"150\" x2=\"340\" y2=\"150\" " + INK + " stroke-width=\"0.8\"/>" +
    saguaro(170, 40, 150, 22) +
    circ(164, 38, 5, "#fbf7ee") + circ(176, 38, 5, "#fbf7ee") + circ(170, 33, 5, "#fbf7ee") + circ(170, 38, 2, "#f2d24a") +
    el(174, 80, 3.5, 5, "#3b2a1a") +
    "<path d=\"M160 150 l4 -6 l4 6 M174 150 l4 -7 l4 7\" fill=\"#d9b27a\" stroke=\"currentColor\" stroke-width=\"0.5\"/>" +
    path("M40 150 q-4 -14 14 -16 q22 -2 22 16 Z", "#b7a99a", 0.7) + el(52, 160, 3, 1.8, "#3a2416") + el(62, 165, 3, 1.8, "#3a2416") +
    path("M262 150 q4 -8 12 -8 q8 0 10 8", "none", 0.8) + path("M268 150 C270 165 290 172 300 182 q12 8 22 0 q4 -10 -10 -12 q-10 0 -14 4", "#c9a56b", 0.7) + el(312, 176, 6, 3.5, "#9b8a78") +
    lab(170, 33, 205, 18, "sap beetles: in flowers", "bọ hút nhựa: trong hoa", "start") +
    lab(174, 80, 205, 66, "Gila woodpecker: nest hole", "gõ kiến Gila: lỗ tổ", "start") +
    lab(160, 100, 130, 84, "saguaro: open desert", "saguaro: sa mạc trống", "end") +
    lab(170, 146, 205, 128, "termites: base of stem", "mối: gốc thân cây", "start") +
    lab(58, 138, 60, 118, "desert ants: under rocks", "kiến: dưới đá và đất", "above") +
    lab(306, 180, 200, 200, "kangaroo rat: burrow", "chuột kangaroo: hang", "end"));

  // ---------- 4.2 Different ecosystems ----------
  var figMangrove = svg("0 0 360 214",
    rect(0, 118, 230, 92, WATER) + "<path d=\"M0 118 H230\" stroke=\"#5a9bc4\" stroke-width=\"0.8\"/>" +
    "<path d=\"M0 196 H200 L232 150 L360 144 V210 H0 Z\" fill=\"" + MUD + "\"/>" +
    rect(108, 56, 10, 70, "#7a5232") +
    path("M113 96 C95 110 80 150 66 196 M113 100 C104 130 96 160 92 196 M113 100 C124 130 134 160 140 196 M113 96 C135 112 152 150 164 196 M113 108 C90 140 60 170 44 196", "none", 2, " stroke=\"#7a5232\"") +
    el(113, 44, 62, 30, "#4f9a4c") + el(70, 58, 30, 18, "#5aa857") + el(158, 58, 30, 18, "#5aa857") +
    fish(86, 160, 1, "#f0a030") + fish(120, 176, 1, "#f0a030") +
    el(262, 141, 12, 4, "#8a7a5a") + circ(271, 137, 2, "#ffffff") +
    el(290, 145, 6, 2.4, "#8aa34a", " transform=\"rotate(-20 290 145)\"") + el(304, 147, 6, 2.4, "#a08a3a", " transform=\"rotate(15 304 147)\"") +
    circ(296, 151, 0.9, "#333", " ") + circ(300, 152, 0.9, "#333", " ") + circ(308, 151, 0.9, "#333", " ") +
    el(334, 143, 8, 5, "#d9483b") + "<path d=\"M327 145 l-5 4 M328 147 l-4 5 M341 145 l5 4 M340 147 l4 5\" stroke=\"#d9483b\" stroke-width=\"1.2\"/>" +
    el(172, 66, 9, 7, "#a87a4a") + circ(181, 60, 5, "#a87a4a") + path("M163 68 q-10 6 -6 16", "none", 1.2) +
    lab(130, 22, 196, 12, "mangrove tree", "cây đước", "start") +
    lab(66, 152, 56, 130, "roots in sea water", "rễ ngâm nước biển", "above") +
    lab(124, 176, 150, 204, "young fish shelter here", "cá con trú ẩn ở đây", "start") +
    lab(256, 139, 236, 112, "mudskipper", "cá thòi lòi", "end") +
    "<line x1=\"298\" y1=\"146\" x2=\"300\" y2=\"114\" " + INK + " stroke-width=\"0.7\"/>" + circ(298, 146, 1.3, "currentColor", " ") +
    t(300, 99, "fallen leaves are", "lá rụng bị", {}) + t(300, 110, "decomposed by bacteria", "vi khuẩn phân huỷ", {}) +
    lab(334, 148, 336, 162, "crab", "cua", "below") +
    lab(184, 58, 230, 40, "crab-eating macaque", "khỉ ăn cua", "start"));

  var figArctic = svg("0 0 360 210",
    rect(0, 0, 360, 82, "#eaf4fb") + rect(0, 82, 360, 128, "#bfe0f2") +
    circ(22, 20, 10, "#f6d34a", " ") +
    "<path d=\"M34 30 L92 96 M40 24 L120 96\" stroke=\"#e0b400\" stroke-width=\"1\" stroke-dasharray=\"3 3\"/>" +
    path("M40 82 L60 72 H300 L318 82 L300 94 H58 Z", ICE, 0.8) +
    "<path d=\"M62 96 h236\" stroke=\"#4f9a4c\" stroke-width=\"2.4\" stroke-dasharray=\"2 2\"/>" +
    path("M120 132 q6 -6 12 0 M150 124 q6 -6 12 0 M138 142 q6 -6 12 0", "none", 1.6, " stroke=\"#e0708a\"") +
    fish(196, 158, 1.2, "#8aa0b4") + fish(228, 172, 1.2, "#8aa0b4") +
    el(332, 120, 16, 6, "#8a8f98", " transform=\"rotate(-55 332 120)\"") + circ(340, 106, 4, "#8a8f98") +
    el(192, 60, 24, 11, "#fbfaf2") + circ(216, 54, 7, "#fbfaf2") + "<path d=\"M176 66 v8 M186 68 v6 M198 68 v6 M206 66 v8\" stroke=\"currentColor\" stroke-width=\"2\"/>" + circ(221, 54, 1, "#222", " ") +
    el(92, 64, 9, 5, "#e8e8e8") + circ(102, 60, 4, "#e8e8e8") + path("M83 64 q-8 -4 -10 -10", "none", 1.6) +
    t(38, 18, "light passes through the ice", "ánh sáng xuyên qua băng", { a: "start" }) +
    lab(260, 78, 296, 52, "sea ice (ice floe)", "băng biển (tảng băng trôi)", "above") +
    lab(84, 97, 74, 106, "algae grow under the ice", "tảo mọc dưới mặt băng", "below") +
    lab(132, 132, 96, 156, "shrimp-like animals", "sinh vật giống tôm", "end") +
    lab(212, 158, 270, 196, "fish", "cá", "start") +
    lab(330, 126, 330, 150, "seal", "hải cẩu", "below") +
    lab(200, 52, 214, 30, "polar bear", "gấu Bắc Cực", "above") +
    lab(94, 58, 100, 40, "Arctic fox", "cáo Bắc Cực", "above"));

  var rice = "";
  [50, 92, 134, 176, 218, 260].forEach(function (x) {
    rice += "<path d=\"M" + x + " 150 C" + (x - 6) + " 120 " + (x - 12) + " 90 " + (x - 16) + " 62 M" + x + " 150 C" + x + " 110 " + (x + 2) + " 80 " + (x + 2) + " 54 M" + x + " 150 C" + (x + 6) + " 120 " + (x + 12) + " 92 " + (x + 18) + " 66\" fill=\"none\" stroke=\"#4f9a4c\" stroke-width=\"1.6\"/>";
  });
  var figPaddy = svg("0 0 340 190",
    rect(0, 106, 300, 44, WATER) + rect(0, 150, 340, 40, MUD) + rect(300, 96, 40, 54, "#9cc8e2") +
    "<path d=\"M0 106 H300\" stroke=\"#5a9bc4\" stroke-width=\"0.8\"/>" + rice +
    "<path d=\"M20 148 h260\" stroke=\"#4f9a4c\" stroke-width=\"2.2\" stroke-dasharray=\"2 3\"/>" +
    fish(112, 130, 1.1, "#8aa0b4") + arr(334, 126, 306, 126, "#2a8a8a") + fish(318, 116, 0.9, "#8aa0b4", true) +
    el(236, 118, 9, 6, "#5aa857") + circ(242, 113, 2, "#ffffff") +
    "<path d=\"M170 30 h26 M178 26 l6 4 l6 -4 M178 34 l6 -4 l6 4\" stroke=\"#3b82f6\" stroke-width=\"1.4\" fill=\"none\"/>" +
    el(318, 46, 10, 6, "#ffffff") + "<path d=\"M326 42 q6 -14 0 -22 l8 -2 M316 52 v20 M320 52 v20\" stroke=\"currentColor\" stroke-width=\"1\" fill=\"none\"/>" +
    lab(30, 64, 32, 30, "rice plants", "cây lúa", "above") +
    lab(90, 148, 102, 166, "algae in shallow water and on the mud", "tảo trong nước nông và trên bùn", "below") +
    lab(112, 130, 70, 98, "fish", "cá", "end") +
    lab(320, 140, 318, 172, "irrigation canal", "kênh dẫn nước", "end") +
    lab(236, 112, 250, 90, "frog", "ếch", "start") +
    lab(196, 30, 216, 16, "dragonfly", "chuồn chuồn", "start") +
    lab(308, 44, 290, 30, "bird", "chim", "end"));

  var figKit = svg("0 0 360 180",
    // pitfall trap
    rect(10, 30, 100, 44, SOIL) + path("M42 30 L48 70 H72 L78 30 Z", "#f4f8fb", 0.8) + el(60, 60, 5, 3, "#3a2416") +
    t(60, 92, "pitfall trap", "bẫy hố", { w: 1 }) +
    // sweep net
    "<line x1=\"136\" y1=\"76\" x2=\"184\" y2=\"36\" stroke=\"#8a6a3c\" stroke-width=\"2\"/>" + el(198, 24, 16, 10, "none", " transform=\"rotate(-35 198 24)\"") +
    path("M186 33 Q206 60 212 16", "#f4f8fb", 0.6) + t(180, 92, "sweep net", "vợt quét", { w: 1 }) +
    // sheet and stick
    path("M250 70 L268 30 L346 36 L330 74 Z", "#f4f8fb", 0.8) + "<line x1=\"300\" y1=\"20\" x2=\"340\" y2=\"52\" stroke=\"#8a6a3c\" stroke-width=\"3\"/>" +
    t(300, 92, "sheet and stick", "tấm vải và que", { w: 1 }) +
    // hand lens
    circ(54, 128, 16, "#dcefff") + "<line x1=\"66\" y1=\"140\" x2=\"86\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"4\"/>" +
    t(60, 176, "hand lens", "kính lúp", { w: 1 }) +
    // camera / phone
    rect(166, 108, 28, 50, "#e9eef4", " rx=\"5\" stroke=\"currentColor\" stroke-width=\"0.8\"") + rect(170, 114, 20, 34, "#ffffff") + circ(180, 153, 2.4, "#cfd6de") +
    t(180, 176, "camera", "máy ảnh", { w: 1 }) +
    // book / identification key
    path("M262 112 L300 118 L338 112 V156 L300 162 L262 156 Z", "#fbf7ee", 0.8) + "<line x1=\"300\" y1=\"118\" x2=\"300\" y2=\"162\" stroke=\"currentColor\" stroke-width=\"0.8\"/>" +
    "<path d=\"M268 128 h26 M268 134 h22 M268 140 h26 M306 128 h26 M306 134 h20 M306 140 h26\" stroke=\"#8a94a6\" stroke-width=\"1\"/>" +
    t(300, 176, "book or key", "sách, khoá định loại", { w: 1 }));

  // ---------- 4.3 Intruders in an ecosystem ----------
  var figTimeline = svg("0 0 360 130",
    arr(10, 62, 352, 62, "currentColor", 1.4) +
    [[30, "about 66 million years ago", "khoảng 66 triệu năm trước", "New Zealand separates", "New Zealand tách ra", 1],
     [130, "about 700 years ago", "khoảng 700 năm trước", "people arrive with rats", "người đến cùng chuột", 0],
     [225, "later", "sau đó", "sheep, rabbits, then stoats", "cừu, thỏ, rồi chồn ecmin", 1],
     [320, "today", "ngày nay", "53 native bird species extinct", "53 loài chim bản địa tuyệt chủng", 0]].map(function (m) {
      var up = m[5], y1 = up ? 28 : 88;
      return circ(m[0], 62, 4, "#d9483b", " ") + "<line x1=\"" + m[0] + "\" y1=\"62\" x2=\"" + m[0] + "\" y2=\"" + (up ? 40 : 76) + "\" stroke=\"currentColor\" stroke-width=\"0.7\"/>" +
        t(m[0], y1, m[1], m[2], { w: 1, s: 9, a: m[0] < 60 ? "start" : (m[0] > 300 ? "end" : "middle") }) +
        t(m[0], y1 + 11, m[3], m[4], { s: 9, a: m[0] < 60 ? "start" : (m[0] > 300 ? "end" : "middle") });
    }).join("") +
    t(352, 124, "(not to scale)", "(không theo tỉ lệ)", { a: "end", s: 8 }));

  var figStoat = svg("0 0 360 150",
    box(90, 28, 160, 34, [["Rabbits brought on ships", "Thỏ được mang theo tàu"], ["as food", "để làm thức ăn"]]) +
    box(270, 28, 160, 34, [["Rabbits escape and eat", "Thỏ trốn ra, ăn cỏ"], ["grass in sheep pastures", "ở đồng cỏ nuôi cừu"]]) +
    box(270, 118, 160, 34, [["Stoats brought from Europe", "Đưa chồn ecmin từ châu Âu"], ["to control the rabbits", "sang để trị thỏ"]]) +
    box(90, 118, 160, 34, [["Stoats eat native birds,", "Chồn ecmin ăn chim bản địa,"], ["eggs and kiwi chicks", "trứng và chim kiwi non"]], "#fbe1dc") +
    arr(172, 28, 188, 28) + arr(270, 46, 270, 100) + arr(188, 118, 172, 118));

  // ---------- 4.4 Bioaccumulation ----------
  var figEggs = svg("0 0 300 150",
    path("M62 20 C90 20 104 60 104 84 C104 106 86 118 62 118 C38 118 20 106 20 84 C20 60 34 20 62 20 Z", "#fbf7ee", 4) +
    path("M222 20 C250 20 264 60 264 84 C264 106 246 118 222 118 C198 118 180 106 180 84 C180 60 194 20 222 20 Z", "#fbf7ee", 0.8) +
    "<path d=\"M214 22 l6 12 l-8 8 l10 10 l-6 10\" fill=\"none\" stroke=\"#d9483b\" stroke-width=\"1.2\"/>" +
    t(62, 80, "thick shell", "vỏ dày", {}) + t(226, 86, "thin shell", "vỏ mỏng", {}) +
    t(62, 134, "normal egg", "trứng bình thường", { w: 1 }) +
    t(222, 134, "mother had DDT in her body:", "chim mẹ có DDT trong cơ thể:", { w: 1, s: 9 }) + t(222, 146, "the shell breaks easily", "vỏ trứng dễ vỡ", { s: 9 }));

  var figTokens = svg("0 0 360 90",
    box(60, 30, 104, 30, [["insects", "côn trùng", 1], ["about 21 people", "khoảng 21 người", 0, 8.5]], "#fdf3dc") +
    box(180, 30, 104, 30, [["small birds", "chim nhỏ", 1], ["about 8 people", "khoảng 8 người", 0, 8.5]], "#fdf3dc") +
    box(300, 30, 104, 30, [["eagle", "đại bàng", 1], ["1 person", "1 người", 0, 8.5]], "#fdf3dc") +
    arr(113, 30, 127, 30) + arr(233, 30, 247, 30) +
    t(60, 66, "… red tokens each", "… thẻ đỏ mỗi con", { s: 9 }) + t(180, 66, "… red tokens each", "… thẻ đỏ mỗi con", { s: 9 }) + t(300, 66, "… red tokens each", "… thẻ đỏ mỗi con", { s: 9 }) +
    t(180, 84, "red tokens = DDT", "thẻ đỏ = DDT", { s: 9, c: "#d9483b", w: 1 }));

  var RED = "#d9483b";
  var dots = "";
  [[136, 168], [146, 162], [156, 170], [142, 176], [152, 158], [162, 164], [148, 170]].forEach(function (p) { dots += el(p[0], p[1], 2, 1.4, "#ffffff"); });
  var figPpm = svg("0 0 360 220",
    rect(0, 72, 360, 148, "#bfe0f2") + "<path d=\"M0 72 q15 -4 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0\" fill=\"none\" stroke=\"#5a9bc4\" stroke-width=\"1\"/>" +
    "<path d=\"M0 6 L60 72 M0 20 L48 72 M10 0 L72 72\" stroke=\"#9aa5b4\" stroke-width=\"0.7\" stroke-dasharray=\"2 2\"/>" +
    arr(70, 30, 96, 84, RED) + t(78, 18, "DDT is sprayed onto water", "DDT được phun xuống nước", { a: "start", s: 9 }) + t(78, 29, "to kill mosquito larvae", "để diệt bọ gậy (ấu trùng muỗi)", { a: "start", s: 9 }) +
    t(100, 98, "water", "nước", { s: 9, w: 1 }) + t(100, 109, "0.00005 ppm", "0.00005 ppm", { s: 9 }) +
    arr(104, 116, 132, 154, RED) + dots +
    t(150, 192, "protoctists", "sinh vật nguyên sinh", { s: 9, w: 1 }) + t(150, 203, "0.04 ppm", "0.04 ppm", { s: 9 }) +
    arr(174, 170, 226, 170, RED) +
    path("M236 168 q6 -8 12 0 M250 172 q6 -8 12 0", "none", 1.8, " stroke=\"#e0708a\"") +
    t(250, 192, "shrimps", "tôm", { s: 9, w: 1 }) + t(250, 203, "0.16 ppm", "0.16 ppm", { s: 9 }) +
    arr(268, 162, 292, 140, RED) + fish(304, 112, 1.4, "#8aa0b4") +
    t(326, 134, "minnows", "cá tuế", { s: 9, w: 1 }) + t(326, 145, "0.50 ppm", "0.50 ppm", { s: 9 }) +
    path("M330 100 C340 70 320 46 262 36", "none", 1.1, " stroke=\"" + RED + "\"") + arr(270, 37.5, 258, 35.5, RED) +
    el(226, 36, 18, 5.5, "#5d6470") + circ(246, 31, 4, "#5d6470") + "<path d=\"M249 31 l8 1\" stroke=\"#5d6470\" stroke-width=\"1.6\"/>" +
    path("M222 33 L206 12 L236 32 Z M226 34 L240 14 L234 33 Z", "#4a505b", 0.5) + path("M208 37 l-8 3 l2 -6 Z", "#5d6470", 0.5) +
    t(226, 56, "cormorants", "chim cốc", { s: 9, w: 1 }) + t(226, 67, "26.40 ppm", "26.40 ppm", { s: 9 }));

  function dotsIn(cx, cy, n) {
    var s = "";
    for (var i = 0; i < n; i++) s += circ(cx - 10 + (i % 5) * 5, cy - 4 + Math.floor(i / 5) * 5, 1.6, RED, " ");
    return s;
  }
  var figTwo = svg("0 0 360 150",
    t(84, 14, "bioaccumulation", "tích luỹ sinh học", { w: 1 }) + t(84, 26, "inside ONE animal, over its life", "trong MỘT con vật, theo thời gian", { s: 8.5 }) +
    [[34, 2, "young", "còn non"], [84, 5, "older", "lớn hơn"], [134, 9, "old", "già"]].map(function (f) {
      return el(f[0], 70, 20, 11, "#dbe6ef") + dotsIn(f[0] + 2, 70, f[1]) + t(f[0], 98, f[2], f[3], { s: 9 });
    }).join("") + arr(20, 114, 150, 114) + t(84, 128, "time", "thời gian", { s: 9 }) +
    "<line x1=\"176\" y1=\"8\" x2=\"176\" y2=\"142\" stroke=\"#8a94a6\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/>" +
    t(270, 14, "biomagnification", "khuếch đại sinh học", { w: 1 }) + t(270, 26, "rising along a food chain", "tăng dần dọc chuỗi thức ăn", { s: 8.5 }) +
    [[204, 1, "algae", "tảo"], [248, 3, "shrimp", "tôm"], [292, 6, "fish", "cá"], [336, 10, "cormorant", "chim cốc"]].map(function (f, i) {
      return circ(f[0], 70, 15, "#eef3e4") + dotsIn(f[0] + 1, 68, f[1]) + t(f[0], 98, f[2], f[3], { s: 9 }) + (i ? arr(f[0] - 28, 70, f[0] - 17, 70) : "");
    }).join("") + t(270, 128, "red dots = DDT (not to scale)", "chấm đỏ = DDT (không theo tỉ lệ)", { s: 8.5, c: RED }));

  (window.GAME_PAGE = window.GAME_PAGE || []).push({
    book: "s8", unit: 4,
    sections: {
      "4.1": {
        skip: [],
        defs: {
          "adaptations": { en: "features of an organism that help it to survive where it lives", vi: "những đặc điểm giúp sinh vật sống sót ở nơi nó sống" },
          "ecology": { en: "the study of ecosystems", vi: "ngành khoa học nghiên cứu các hệ sinh thái" },
          "ecosystem": { en: "a network of interactions between all the organisms in an area and the non-living things around them", vi: "mạng lưới tương tác giữa mọi sinh vật ở một vùng và các yếu tố không sống quanh chúng" },
          "environment": { en: "everything around an organism: other organisms and non-living things such as light, temperature, soil, water and air", vi: "mọi thứ quanh một sinh vật: sinh vật khác và các yếu tố không sống như ánh sáng, nhiệt độ, đất, nước, không khí" },
          "food web": { en: "a diagram of many joined food chains that shows what eats what in an ecosystem", vi: "sơ đồ gồm nhiều chuỗi thức ăn nối với nhau, cho biết loài nào ăn loài nào trong hệ sinh thái" },
          "habitat": { en: "the place where an organism naturally lives", vi: "nơi một sinh vật sống trong tự nhiên" },
          "interact": { en: "to affect each other: what one organism does changes what happens to another", vi: "tác động lẫn nhau: việc sinh vật này làm ảnh hưởng đến sinh vật khác" },
          "nectar": { en: "a sugary liquid made by flowers; insects, birds and bats feed on it", vi: "chất lỏng ngọt do hoa tiết ra; côn trùng, chim và dơi ăn nó" },
          "nocturnal": { en: "active at night and resting during the day", vi: "hoạt động vào ban đêm và nghỉ vào ban ngày" },
          "pollen": { en: "tiny grains made by flowers that carry the male cells", vi: "những hạt rất nhỏ do hoa tạo ra, mang tế bào sinh dục đực" },
          "pollinating": { en: "carrying pollen from one flower to another so that the plant can make seeds", vi: "mang hạt phấn từ hoa này sang hoa khác để cây tạo được hạt" }
        },
        blocks: [
          { h: { en: "Getting started", vi: "Khởi động" } },
          { key: { en: "Cacti are plants that are adapted to life in deserts.", vi: "Xương rồng là thực vật thích nghi với cuộc sống ở sa mạc." }, ideas: [0] },
          { pts: [
            { en: "'Cacti' is the plural of 'cactus'.", vi: "'Cacti' là số nhiều của 'cactus' (cây xương rồng)." },
            { en: "Look at a real cactus or a photo of one, then talk with a partner.", vi: "Quan sát một cây xương rồng thật hoặc ảnh của nó, rồi trao đổi với bạn." }
          ], ideas: [0] },
          { q: [
            { en: "Why is it hard to live in a desert?", vi: "Vì sao sống ở sa mạc lại khó khăn?" },
            { en: "In what ways are cacti suited to desert life?", vi: "Xương rồng thích nghi với cuộc sống sa mạc theo những cách nào?" }
          ] },

          { h: { en: "A desert in Arizona", vi: "Một sa mạc ở Arizona" } },
          { key: { en: "Deserts get little rain, so desert organisms need **adaptations** to survive with ==very little water==.", vi: "Sa mạc ít mưa, nên sinh vật ở đó cần **đặc điểm thích nghi (adaptations)** để sống với ==rất ít nước==." }, ideas: [1] },
          { pts: [
            { en: "The book's photo shows the Sonoran Desert in Arizona, in the USA.", vi: "Ảnh trong sách là Sa mạc Sonoran ở Arizona, Hoa Kỳ." },
            { en: "The tall plants are saguaro cacti. They grow very slowly – some are more than 100 years old.", vi: "Những cây cao là xương rồng saguaro. Chúng lớn rất chậm – có cây đã hơn 100 tuổi." },
            { en: "Saguaro roots spread out wide ==just under the soil surface==, ready to soak up any rain.", vi: "Rễ saguaro lan rộng ==ngay dưới mặt đất==, sẵn sàng hút mọi giọt mưa." }
          ], ideas: [1] },
          { fig: { svg: figSaguaro, caption: { en: "A saguaro and a teddy bear cholla: homes for birds", vi: "Cây saguaro và cây cholla gấu bông: nhà của các loài chim" } } },
          { pts: [
            { en: "Many animals live among the cacti and the other desert plants.", vi: "Nhiều động vật sống giữa các cây xương rồng và cây sa mạc khác." },
            { en: "Gila woodpeckers dig holes in saguaros to nest in. Other birds visit the holes too.", vi: "Chim gõ kiến Gila khoét lỗ trong thân saguaro để làm tổ. Các loài chim khác cũng ghé vào các lỗ này." },
            { en: "Cactus wrens nest in teddy bear chollas. These are so spiky that few animals come near, so ==eggs and chicks are safe from predators==.", vi: "Chim hồng tước xương rồng làm tổ trong cây cholla gấu bông. Cây nhiều gai đến mức ít con vật dám lại gần, nên ==trứng và chim non an toàn trước kẻ săn mồi==." }
          ], ideas: [2] },
          { pts: [
            { en: "On hot days, lizards, tortoises and other animals rest in the shade of plants or dig into the cooler soil.", vi: "Ngày nóng, thằn lằn, rùa cạn và các con vật khác nghỉ trong bóng cây hoặc đào xuống lớp đất mát hơn." },
            { en: "At night the temperature falls. Kangaroo rats come out to feed, watching out for rattlesnakes and coyotes.", vi: "Ban đêm nhiệt độ giảm. Chuột kangaroo ra kiếm ăn, luôn cảnh giác với rắn đuôi chuông và chó sói đồng cỏ (coyote)." }
          ], ideas: [3] },
          { pts: [
            { en: "Heavy rain usually falls at least once a year. Then the desert changes: many plants flower quickly.", vi: "Thường mỗi năm có ít nhất một trận mưa lớn. Khi đó sa mạc đổi khác: nhiều cây ra hoa rất nhanh." },
            { en: "Insects feed on **nectar** and **pollen**. While they feed they are **pollinating** the flowers, which helps the plants reproduce.", vi: "Côn trùng ăn **mật hoa (nectar)** và **hạt phấn (pollen)**. Trong lúc ăn, chúng **thụ phấn (pollinating)** cho hoa, giúp cây sinh sản." },
            { en: "At night, bats drink nectar from the flowers of agave plants.", vi: "Ban đêm, dơi hút mật hoa của cây thùa (agave)." },
            { en: "Ants carry fallen seeds to their nests as a food store. Seeds left uneaten may germinate months or years later.", vi: "Kiến tha hạt rơi về tổ làm kho thức ăn. Những hạt không bị ăn có thể nảy mầm sau nhiều tháng hoặc nhiều năm." }
          ], ideas: [4] },
          { fig: { svg: figRain, caption: { en: "After the rain: flowers, insects, bats and ants", vi: "Sau cơn mưa: hoa, côn trùng, dơi và kiến" } } },

          { h: { en: "Interactions in the Sonoran Desert", vi: "Các tương tác ở Sa mạc Sonoran" } },
          { key: { en: "The desert's animals and plants depend on each other: they **interact**.", vi: "Động vật và thực vật sa mạc phụ thuộc vào nhau: chúng **tương tác (interact)**." }, ideas: [5] },
          { pts: [
            { en: "Interacting means that ==what one organism does affects another==.", vi: "Tương tác nghĩa là ==việc sinh vật này làm ảnh hưởng đến sinh vật khác==." },
            { en: "Activity 4.1.1: with a partner, list the ways desert animals and plants interact.", vi: "Hoạt động 4.1.1: cùng bạn, liệt kê các cách động vật và thực vật sa mạc tương tác với nhau." },
            { en: "Sketch a design first, then build a big picture of the organisms (drawn or cut out) and write how they interact.", vi: "Phác thảo trước, rồi làm một bức tranh lớn về các sinh vật (vẽ hoặc cắt dán) và viết chúng tương tác ra sao." }
          ], ideas: [5] },

          { h: { en: "Non-living things in the desert", vi: "Các yếu tố không sống ở sa mạc" } },
          { key: { en: "Organisms also interact with the non-living parts of their **environment**.", vi: "Sinh vật còn tương tác với các phần không sống của **môi trường (environment)**." }, ideas: [6] },
          { pts: [
            { en: "Light – bright sunshine lets plants photosynthesise, making food that other organisms can eat.", vi: "Ánh sáng – nắng gắt giúp cây quang hợp, tạo ra thức ăn cho các sinh vật khác." },
            { en: "Temperature – very hot by day, much cooler at night. Some animals are **nocturnal**, so they avoid overheating and drying out.", vi: "Nhiệt độ – ban ngày rất nóng, ban đêm mát hơn nhiều. Một số con vật **hoạt động về đêm (nocturnal)** để tránh quá nóng và mất nước." },
            { en: "It is cooler under the soil, so animals such as the tarantula dig burrows to shelter in by day.", vi: "Dưới đất mát hơn, nên những con vật như nhện tarantula đào hang để trú ban ngày." },
            { en: "Soil – rocks and soil give plants minerals to grow, and give ground-nesting birds building material.", vi: "Đất – đá và đất cho cây chất khoáng để lớn, và cho chim làm tổ trên mặt đất vật liệu xây tổ." },
            { en: "Water – every organism needs water to keep its cells alive. Rain lets them become more active and reproduce.", vi: "Nước – mọi sinh vật cần nước để giữ tế bào sống. Mưa giúp chúng hoạt động mạnh hơn và sinh sản." },
            { en: "Air – it gives plants carbon dioxide for photosynthesis, and all organisms oxygen for respiration.", vi: "Không khí – cho cây carbon dioxide để quang hợp, và cho mọi sinh vật oxygen để hô hấp." }
          ], ideas: [6] },
          { fig: { svg: figFactors, caption: { en: "Five non-living factors – and the arrows go both ways", vi: "Năm yếu tố không sống – và mũi tên đi cả hai chiều" } } },
          { pts: [
            { en: "It works both ways: ==organisms change their environment too==.", vi: "Tác động diễn ra hai chiều: ==sinh vật cũng làm thay đổi môi trường==." },
            { en: "Droppings of kangaroo rats become part of the soil.", vi: "Phân của chuột kangaroo trở thành một phần của đất." },
            { en: "The gases that organisms take in and give out change the make-up of the air.", vi: "Các khí mà sinh vật lấy vào và thải ra làm thay đổi thành phần của không khí." }
          ], ideas: [7] },

          { h: { en: "The desert ecosystem", vi: "Hệ sinh thái sa mạc" } },
          { key: { en: "An **ecosystem** is a network of interactions between all the organisms and the non-living things around them.", vi: "**Hệ sinh thái (ecosystem)** là mạng lưới tương tác giữa mọi sinh vật và các yếu tố không sống quanh chúng." }, ideas: [7] },
          { pts: [
            { en: "In the desert, everything interacts with everything else. Together, these interactions make the desert ecosystem.", vi: "Ở sa mạc, mọi thứ tương tác với mọi thứ khác. Tất cả các tương tác đó tạo nên hệ sinh thái sa mạc." },
            { en: "Some of the interactions are **food webs**.", vi: "Một phần các tương tác là **lưới thức ăn (food webs)**." },
            { en: "Plants are the producers in a food web: they use energy from sunlight to make food.", vi: "Thực vật là sinh vật sản xuất trong lưới thức ăn: chúng dùng năng lượng ánh sáng Mặt Trời để tạo thức ăn." },
            { en: "As animals eat the plants and one another, ==energy is passed through the food web==.", vi: "Khi động vật ăn cây và ăn lẫn nhau, ==năng lượng được truyền qua lưới thức ăn==." }
          ], ideas: [8] },
          { fig: { svg: figWeb, caption: { en: "The book's food web in the Sonoran Desert, redrawn", vi: "Lưới thức ăn ở Sa mạc Sonoran trong sách, vẽ lại" }, wide: true } },
          { pts: [
            { en: "Food webs matter, but they are not the only interactions. Plants give some animals places to nest.", vi: "Lưới thức ăn rất quan trọng, nhưng không phải tương tác duy nhất. Cây cho một số con vật chỗ làm tổ." },
            { en: "Plant roots hold the soil together, so it is not washed away when it rains.", vi: "Rễ cây giữ đất lại, để đất không bị nước mưa cuốn trôi." },
            { en: "Animals help plants reproduce by pollinating their flowers or spreading their seeds.", vi: "Động vật giúp cây sinh sản bằng cách thụ phấn cho hoa hoặc phát tán hạt." },
            { en: "Ecosystems are very complicated. Studying them is called **ecology** – and ==there is always something new to discover==.", vi: "Hệ sinh thái rất phức tạp. Ngành nghiên cứu chúng là **sinh thái học (ecology)** – và ==luôn còn điều mới để khám phá==." }
          ], ideas: [9] },
          { q: [
            { en: "Which **two** organisms in the food web diagram are producers?", vi: "Hai sinh vật nào trong sơ đồ lưới thức ăn là sinh vật sản xuất?" },
            { en: "Explain why this food web could not exist without its producers.", vi: "Giải thích vì sao lưới thức ăn này không thể tồn tại nếu thiếu sinh vật sản xuất." },
            { en: "What do the arrows in a food web stand for?", vi: "Các mũi tên trong lưới thức ăn biểu thị điều gì?" },
            { en: "Give two examples of interactions between desert organisms that have nothing to do with feeding.", vi: "Nêu hai ví dụ về tương tác giữa các sinh vật sa mạc không liên quan đến việc ăn." }
          ] },

          { h: { en: "Habitats in a desert ecosystem", vi: "Các môi trường sống trong hệ sinh thái sa mạc" } },
          { key: { en: "The place where an organism naturally lives is its **habitat**. One desert has ==many different habitats==.", vi: "Nơi một sinh vật sống trong tự nhiên là **môi trường sống (habitat)** của nó. Một sa mạc có ==rất nhiều môi trường sống khác nhau==." }, ideas: [10] },
          { pts: [
            { en: "Saguaro cactus: the open desert.", vi: "Xương rồng saguaro: vùng sa mạc trống trải." },
            { en: "Gila woodpecker: a saguaro (its nest), plus the air and ground of the open desert (where it finds food).", vi: "Chim gõ kiến Gila: cây saguaro (nơi làm tổ), cùng không trung và mặt đất sa mạc (nơi kiếm ăn)." },
            { en: "Desert ant: under the rocks and soil, and on the soil surface.", vi: "Kiến sa mạc: dưới đá và đất, và trên mặt đất." },
            { en: "Termites: at the base of saguaro stems. Sap beetles: inside saguaro flowers.", vi: "Mối: ở gốc thân saguaro. Bọ hút nhựa: bên trong hoa saguaro." },
            { en: "Kangaroo rats: in burrows, coming out at night to look for food.", vi: "Chuột kangaroo: trong hang, ra ngoài tìm thức ăn vào ban đêm." }
          ], ideas: [10] },
          { fig: { svg: figHabitats, caption: { en: "Many habitats around one saguaro", vi: "Nhiều môi trường sống quanh một cây saguaro" } } },
          { q: [ { en: "Explain the difference between an ecosystem and a habitat.", vi: "Giải thích sự khác nhau giữa hệ sinh thái và môi trường sống." } ] },

          { h: { en: "Activity 4.1.2: How a species fits into the desert ecosystem", vi: "Hoạt động 4.1.2: Một loài hoà vào hệ sinh thái sa mạc ra sao" } },
          { pts: [
            { en: "In a group of three or four, choose ONE desert species – from the Sonoran or another desert.", vi: "Theo nhóm 3–4 bạn, chọn MỘT loài sống ở sa mạc – ở Sonoran hoặc sa mạc khác." },
            { en: "Use the internet and the library: what it eats and what eats it, its habitat, and how it is adapted.", vi: "Dùng internet và thư viện: nó ăn gì và con gì ăn nó, môi trường sống, và cách nó thích nghi." },
            { en: "Find how it affects other organisms and non-living things (not by feeding), and how they affect it. Make a poster or talk.", vi: "Tìm xem nó ảnh hưởng đến sinh vật khác và yếu tố không sống thế nào (ngoài việc ăn), và ngược lại. Làm áp phích hoặc bài trình bày." }
          ], ideas: [11] },
          { q: [
            { en: "Where did you find the best and most interesting information?", vi: "Em tìm được thông tin hay và thú vị nhất ở đâu?" },
            { en: "Which websites were most useful, and how did you choose ones likely to be correct?", vi: "Trang web nào hữu ích nhất, và em chọn những trang đáng tin cậy bằng cách nào?" }
          ] }
        ],
        extend: [
          { src: 0, icon: "🌵", tag: { en: "Plants", vi: "Thực vật" }, q: { en: "Why is a saguaro heavier after a big rain?", vi: "Vì sao cây saguaro nặng hơn sau một trận mưa lớn?" }, a: { en: "Its stem is pleated like an accordion. The pleats ==swell up to store water==, so after heavy rain the cactus – which can grow taller than 12 m – holds much more water.", vi: "Thân cây có nếp gấp như đàn xếp. Các nếp ==phồng ra để trữ nước==, nên sau mưa lớn cây – có thể cao hơn 12 m – chứa nhiều nước hơn hẳn." } },
          { src: 1, icon: "🐭", tag: { en: "Animals", vi: "Động vật" }, q: { en: "Does a kangaroo rat ever drink?", vi: "Chuột kangaroo có bao giờ uống nước không?" }, a: { en: "Hardly ever. It ==gets water from the dry seeds it eats== and loses very little water in its urine.", vi: "Hầu như không. Nó ==lấy nước từ hạt khô mà nó ăn== và thải rất ít nước qua nước tiểu." } },
          { src: 2, icon: "🏜️", tag: { en: "Viet Nam", vi: "Việt Nam" }, q: { en: "Does Viet Nam have dry, desert-like places?", vi: "Việt Nam có vùng khô hạn giống sa mạc không?" }, a: { en: "Yes – the sand dunes of Ninh Thuận and Bình Thuận. Cacti and lizards there are ==adapted to heat and little rain==.", vi: "Có – các cồn cát ở Ninh Thuận và Bình Thuận. Xương rồng và thằn lằn ở đó ==thích nghi với nắng nóng và ít mưa==." } }
        ]
      },

      "4.2": {
        skip: [],
        defs: {
          "mangroves": { en: "trees that can grow with their roots in sea water, forming forests on tropical coasts", vi: "cây có thể mọc với rễ ngâm trong nước biển, tạo thành rừng ở bờ biển nhiệt đới" },
          "ice floe": { en: "a large flat piece of floating sea ice", vi: "một tảng băng biển lớn, phẳng, nổi trên mặt nước" },
          "algae": { en: "simple plant-like organisms; many are single-celled and live in water", vi: "sinh vật đơn giản giống thực vật; nhiều loài là đơn bào và sống trong nước" },
          "pitfall trap": { en: "a cup set into the ground so that small animals walking on the surface fall in", vi: "một cái cốc chôn ngang mặt đất để con vật nhỏ bò trên mặt đất rơi vào" },
          "sweep net": { en: "a large net on a long pole, swept through grass or water to catch small animals", vi: "túi lưới lớn ở đầu cán dài, quét qua cỏ hoặc nước để bắt con vật nhỏ" }
        },
        blocks: [
          { h: { en: "Getting started", vi: "Khởi động" } },
          { key: { en: "Is an ecosystem just a place – or more than a place?", vi: "Hệ sinh thái chỉ là một nơi chốn – hay còn hơn thế?" }, ideas: [0] },
          { pts: [
            { en: "Marcus says an ecosystem is a place. Sofia says it is more than just a place.", vi: "Marcus nói hệ sinh thái là một nơi chốn. Sofia nói nó không chỉ là một nơi chốn." },
            { en: "Decide on your own who is right, then share your ideas with a partner.", vi: "Tự quyết định ai đúng, rồi chia sẻ ý kiến với bạn." }
          ], ideas: [0] },

          { h: { en: "More about ecosystems", vi: "Thêm về hệ sinh thái" } },
          { key: { en: "The Sonoran Desert is ==just one of many ecosystems== on Earth.", vi: "Sa mạc Sonoran ==chỉ là một trong rất nhiều hệ sinh thái== trên Trái Đất." }, ideas: [0] },
          { pts: [ { en: "Three more examples: mangrove forests, sea ice in the Arctic Ocean, and a rice paddy.", vi: "Ba ví dụ nữa: rừng ngập mặn, băng biển ở Bắc Băng Dương, và ruộng lúa nước." } ], ideas: [0] },

          { h: { en: "Mangrove forest", vi: "Rừng ngập mặn" } },
          { key: { en: "**Mangroves** are trees that grow with their roots in sea water.", vi: "**Cây ngập mặn (mangroves)** là cây mọc với rễ ngâm trong nước biển." }, ideas: [1] },
          { pts: [
            { en: "They form forests along the coasts of many tropical countries.", vi: "Chúng tạo thành rừng dọc bờ biển của nhiều nước nhiệt đới." },
            { en: "Young fish live among the roots, safe from larger fish that might eat them.", vi: "Cá con sống giữa các rễ, an toàn trước cá lớn có thể ăn chúng." },
            { en: "When the tide is out, mudskippers climb onto the mud and eat whatever they can find.", vi: "Khi thuỷ triều rút, cá thòi lòi bò lên bùn và ăn bất cứ thứ gì tìm được." }
          ], ideas: [1] },
          { pts: [
            { en: "Mangrove leaves that fall onto the mud are ==decomposed by bacteria==.", vi: "Lá đước rụng xuống bùn ==bị vi khuẩn phân huỷ==." },
            { en: "Prawns and crabs eat the partly decomposed leaves.", vi: "Tôm và cua ăn những chiếc lá đã phân huỷ một phần." },
            { en: "Crab-eating macaques – a kind of monkey – climb through the trees and catch crabs on the roots and the mud.", vi: "Khỉ ăn cua – một loài khỉ – leo qua các cây và bắt cua trên rễ cây và trên bùn." }
          ], ideas: [2] },
          { fig: { svg: figMangrove, caption: { en: "Interactions in a mangrove forest", vi: "Các tương tác trong rừng ngập mặn" }, wide: true } },

          { h: { en: "Sea ice in the Arctic Ocean", vi: "Băng biển ở Bắc Băng Dương" } },
          { key: { en: "In the Arctic winter it is so cold that ==some of the sea water freezes==.", vi: "Mùa đông ở Bắc Cực lạnh đến mức ==một phần nước biển đóng băng==." }, ideas: [3] },
          { pts: [
            { en: "Seals hunt fish in the water, but must come up to the surface to breathe air.", vi: "Hải cẩu săn cá dưới nước, nhưng phải ngoi lên mặt nước để thở." },
            { en: "Polar bears patrol the ice for seals to kill and eat. They swim well and can move from one **ice floe** to another.", vi: "Gấu Bắc Cực tuần tra trên băng tìm hải cẩu để bắt ăn. Chúng bơi giỏi và có thể đi từ **tảng băng trôi (ice floe)** này sang tảng khác." },
            { en: "Arctic foxes also search the ice for food.", vi: "Cáo Bắc Cực cũng tìm thức ăn trên băng." }
          ], ideas: [3] },
          { pts: [
            { en: "Enough light passes through the ice for tiny **algae** (single-celled plants) to grow on the underside of the ice floes.", vi: "Đủ ánh sáng xuyên qua băng để **tảo (algae)** nhỏ li ti (thực vật đơn bào) mọc ở mặt dưới các tảng băng." },
            { en: "Tiny shrimp-like animals eat the algae, and fish eat the shrimp-like animals.", vi: "Những sinh vật nhỏ giống tôm ăn tảo, và cá ăn các sinh vật giống tôm đó." }
          ], ideas: [4] },
          { fig: { svg: figArctic, caption: { en: "Above and below the Arctic sea ice", vi: "Trên và dưới băng biển Bắc Cực" }, wide: true } },

          { h: { en: "Rice paddy", vi: "Ruộng lúa nước" } },
          { key: { en: "Not every ecosystem is natural: the book's rice paddies in Malaysia are ==farmed by people==.", vi: "Không phải hệ sinh thái nào cũng tự nhiên: ruộng lúa ở Malaysia trong sách ==do con người canh tác==." }, ideas: [5] },
          { pts: [
            { en: "At some times of year the paddy fields are flooded. Algae grow in the shallow water and on the mud at the edges.", vi: "Vào một số thời điểm trong năm, ruộng được cho ngập nước. Tảo mọc trong lớp nước nông và trên bùn ở rìa ruộng." },
            { en: "Fish swim into the flooded paddies from the irrigation canals. Frogs and dragonflies breed in the water.", vi: "Cá bơi vào ruộng ngập từ các kênh dẫn nước. Ếch và chuồn chuồn sinh sản trong nước." }
          ], ideas: [5] },
          { pts: [
            { en: "The water is shallow, so it ==heats up quickly by day and cools quickly at night==.", vi: "Nước nông nên ==ban ngày nóng lên nhanh, ban đêm nguội đi nhanh==." },
            { en: "Farmers often add fertiliser. It makes the rice AND the algae grow faster, giving the animals more food.", vi: "Nông dân thường bón phân. Phân làm cả lúa LẪN tảo mọc nhanh hơn, tạo thêm thức ăn cho động vật." },
            { en: "Many birds feed in and around the paddy fields.", vi: "Nhiều loài chim kiếm ăn trong và quanh ruộng lúa." }
          ], ideas: [6] },
          { fig: { svg: figPaddy, caption: { en: "A flooded rice paddy is a farmed ecosystem", vi: "Ruộng lúa ngập nước là một hệ sinh thái do con người tạo ra" } } },
          { pts: [ { en: "Activity 4.2.1: choose one of these ecosystems, find out more online, and list its habitats and some organisms in each.", vi: "Hoạt động 4.2.1: chọn một trong các hệ sinh thái này, tìm hiểu thêm trên mạng, và liệt kê các môi trường sống cùng vài sinh vật ở mỗi nơi." } ], ideas: [7] },

          { h: { en: "Think like a scientist: Investigating a local ecosystem", vi: "Suy nghĩ như nhà khoa học: Tìm hiểu một hệ sinh thái gần trường" } },
          { key: { en: "Study an ecosystem near school: a garden, part of the playing field, a group of trees or a pond.", vi: "Tìm hiểu một hệ sinh thái gần trường: khu vườn, một phần sân chơi, một nhóm cây hoặc một cái ao." }, ideas: [8] },
          { pts: [
            { en: "Safety: you work outside, so ==stay in the same area as your class and always stay with a partner==.", vi: "An toàn: em làm việc ngoài trời, nên ==ở cùng khu vực với cả lớp và luôn đi cùng một bạn==." },
            { en: "Choose the equipment that suits your ecosystem (the book's pictures are not drawn to scale).", vi: "Chọn dụng cụ phù hợp với hệ sinh thái em tìm hiểu (hình dụng cụ trong sách không theo tỉ lệ)." }
          ], ideas: [8] },
          { pts: [
            { en: "A **pitfall trap** is a plastic cup set into the ground. Small animals such as beetles crawl over the surface, fall in and cannot get out.", vi: "**Bẫy hố (pitfall trap)** là cốc nhựa chôn ngang mặt đất. Con vật nhỏ như bọ cánh cứng bò trên mặt đất, rơi vào và không ra được." },
            { en: "Check the trap often – otherwise you may find just one very fat carnivorous beetle in it!", vi: "Kiểm tra bẫy thường xuyên – kẻo em chỉ thấy đúng một con bọ ăn thịt béo múp trong đó!" },
            { en: "A **sweep net** is a big net on a long pole. Sweep it through long grass for insects, or use it in a pond or small stream.", vi: "**Vợt quét (sweep net)** là túi lưới lớn ở đầu cán dài. Quét qua cỏ cao để bắt côn trùng, hoặc dùng ở ao, suối nhỏ." },
            { en: "For insects on low branches, tap the branch with a stick while friends hold a sheet (or an upside-down umbrella) under it.", vi: "Với côn trùng trên cành thấp, gõ nhẹ cành bằng que trong khi bạn giữ tấm vải (hoặc ô lật ngược) bên dưới." },
            { en: "A hand lens shows very small organisms. A camera records ones you cannot name yet. Books and quick keys help you identify them.", vi: "Kính lúp giúp xem sinh vật rất nhỏ. Máy ảnh ghi lại loài em chưa biết tên. Sách và khoá định loại nhanh giúp nhận biết chúng." }
          ], ideas: [9] },
          { fig: { svg: figKit, caption: { en: "Equipment for finding organisms (not to scale)", vi: "Dụng cụ để tìm sinh vật (không theo tỉ lệ)" } } },
          { pts: [
            { en: "If you catch animals, take great care of them, do not take them from their habitat, and ==release them exactly where you found them==.", vi: "Nếu bắt động vật, hãy chăm sóc thật cẩn thận, không mang chúng khỏi môi trường sống, và ==thả lại đúng chỗ đã bắt==." },
            { en: "Step 1: look all around. Describe or draw the area: how big? which plants? sunny or shady? damp or dry?", vi: "Bước 1: quan sát xung quanh. Mô tả hoặc vẽ khu vực: rộng bao nhiêu? có cây gì? nắng hay râm? ẩm hay khô?" },
            { en: "Step 2: find habitats – in a garden: under stones, in the soil, on its surface, on leaves, in flowers, on tree trunks, in the air.", vi: "Bước 2: tìm các môi trường sống – ở khu vườn: dưới đá, trong đất, trên mặt đất, trên lá, trong hoa, trên thân cây, trong không khí." },
            { en: "Step 3: list the organisms in each habitat; photograph or draw unknown ones. You may find fungi too. What are the animals doing?", vi: "Bước 3: liệt kê sinh vật ở mỗi môi trường sống; chụp ảnh hoặc vẽ loài chưa biết. Có thể gặp cả nấm. Các con vật đang làm gì?" }
          ], ideas: [10] },
          { pts: [
            { en: "Step 4: if you can, visit at different times of day – or even at night. How does the ecosystem change?", vi: "Bước 4: nếu được, hãy đến vào các thời điểm khác nhau – thậm chí ban đêm. Hệ sinh thái thay đổi ra sao?" },
            { en: "Step 5: draw the interactions you saw – insects at flowers, animals eating, hiding from predators or the Sun, burrows, decomposers.", vi: "Bước 5: vẽ các tương tác em thấy – côn trùng đến hoa, con vật đang ăn, trốn kẻ săn mồi hay nắng, hang trong đất, sinh vật phân giải." },
            { en: "Self-assessment: give yourself 0, 1 or 2 for each of six points (safety, description, habitats, methods, organisms, diagram) – out of 12.", vi: "Tự đánh giá: cho mình 0, 1 hoặc 2 điểm ở mỗi tiêu chí trong sáu tiêu chí (an toàn, mô tả, môi trường sống, phương pháp, sinh vật, sơ đồ) – tối đa 12." }
          ], ideas: [11] },
          { q: [ { en: "If you did a similar investigation again, how could you do it better?", vi: "Nếu làm lại một cuộc tìm hiểu tương tự, em có thể làm tốt hơn thế nào?" } ] }
        ],
        extend: [
          { src: 0, icon: "🌳", tag: { en: "Viet Nam", vi: "Việt Nam" }, q: { en: "Is there a famous mangrove forest in Viet Nam?", vi: "Việt Nam có khu rừng ngập mặn nổi tiếng nào không?" }, a: { en: "Yes – Cần Giờ near Hồ Chí Minh City, a World Biosphere Reserve. It was replanted after the war and now ==shields the city from waves and wind==.", vi: "Có – Cần Giờ gần TP. Hồ Chí Minh, Khu dự trữ sinh quyển thế giới. Rừng được trồng lại sau chiến tranh và nay ==che chắn sóng, gió cho thành phố==." } },
          { src: 1, icon: "🧊", tag: { en: "Climate", vi: "Khí hậu" }, q: { en: "What happens to polar bears when the sea ice shrinks?", vi: "Điều gì xảy ra với gấu Bắc Cực khi băng biển thu hẹp?" }, a: { en: "As Earth warms there is less ice. Polar bears ==lose the ice they hunt seals from==, and less algae grows under the ice – the start of the food chain.", vi: "Trái Đất ấm lên nên băng ít đi. Gấu Bắc Cực ==mất chỗ săn hải cẩu==, và tảo dưới băng – thức ăn đầu chuỗi – cũng ít đi." } },
          { src: 2, icon: "🐟", tag: { en: "Farming", vi: "Nông nghiệp" }, q: { en: "Why do some Vietnamese farmers keep fish in their rice fields?", vi: "Vì sao một số nông dân Việt Nam thả cá trong ruộng lúa?" }, a: { en: "In rice–fish farming, the fish eat insects and weeds, and ==fish droppings fertilise the rice== – a farmed ecosystem full of helpful interactions.", vi: "Trong mô hình lúa – cá, cá ăn sâu bọ và cỏ dại, ==phân cá bón cho lúa== – một hệ sinh thái nhân tạo đầy tương tác có lợi." } }
        ]
      },

      "4.3": {
        skip: [],
        defs: {
          "eradicate": { en: "to get rid of something completely, for example every stoat in a country", vi: "loại bỏ hoàn toàn một thứ, ví dụ mọi con chồn ecmin trong một nước" },
          "extinct": { en: "no longer existing anywhere: every member of the species has died", vi: "không còn tồn tại ở đâu nữa: mọi cá thể của loài đã chết" },
          "invasive species": { en: "a species brought into an ecosystem where it does not belong, which spreads and harms native species", vi: "loài được đưa vào hệ sinh thái không phải của nó, lan rộng và gây hại cho loài bản địa" },
          "native species": { en: "a species that lives naturally in a place, without people having brought it there", vi: "loài sống tự nhiên ở một nơi, không phải do con người mang đến" },
          "introduced species": { en: "a species that people have brought into a place where it did not live before", vi: "loài do con người mang đến một nơi mà trước đó nó không sống" }
        },
        blocks: [
          { h: { en: "Getting started", vi: "Khởi động" } },
          { key: { en: "What happens when a new species suddenly arrives in an ecosystem?", vi: "Chuyện gì xảy ra khi một loài mới bất ngờ xuất hiện trong hệ sinh thái?" }, ideas: [0] },
          { pts: [
            { en: "Imagine someone brings a new cactus to the Sonoran Desert that grows and reproduces faster than the saguaro.", vi: "Hãy tưởng tượng ai đó mang đến Sa mạc Sonoran một loài xương rồng mới, lớn và sinh sản nhanh hơn saguaro." },
            { en: "In a group of three, list what might happen to the saguaros and to other desert species.", vi: "Theo nhóm ba bạn, liệt kê điều có thể xảy ra với cây saguaro và các loài sa mạc khác." }
          ], ideas: [0] },

          { h: { en: "New species in an ecosystem", vi: "Loài mới trong một hệ sinh thái" } },
          { pts: [
            { en: "You have seen how organisms interact with each other and with their environment.", vi: "Em đã thấy các sinh vật tương tác với nhau và với môi trường thế nào." },
            { en: "A newcomer has to fit into this network – and ==it affects the species already living there==.", vi: "Loài mới đến phải chen vào mạng lưới này – và ==nó ảnh hưởng đến các loài vốn sống ở đó==." }
          ], ideas: [0] },

          { h: { en: "Introduced species in New Zealand", vi: "Các loài được đưa vào New Zealand" } },
          { key: { en: "New Zealand split from all other land ==about 66 million years ago==, so its species developed differently.", vi: "New Zealand tách khỏi mọi vùng đất khác ==khoảng 66 triệu năm trước==, nên các loài ở đây phát triển khác biệt." }, ideas: [1] },
          { pts: [
            { en: "New Zealand is a country in the Pacific Ocean.", vi: "New Zealand là một quốc gia ở Thái Bình Dương." },
            { en: "Because it was cut off, its species became different from those anywhere else on Earth.", vi: "Vì bị tách biệt, các loài ở đây trở nên khác với các loài ở mọi nơi khác trên Trái Đất." }
          ], ideas: [1] },
          { pts: [
            { en: "Before people came, New Zealand had no predatory mammals.", vi: "Trước khi con người đến, New Zealand không có thú săn mồi." },
            { en: "Many **native species** of bird nest on the ground. With nothing to eat their eggs, eggs and chicks were safe.", vi: "Nhiều **loài bản địa (native species)** chim làm tổ trên mặt đất. Không có gì ăn trứng, nên trứng và chim non được an toàn." },
            { en: "Even the adults of several native birds, such as the kiwi, cannot fly.", vi: "Ngay cả chim trưởng thành của nhiều loài bản địa, như kiwi, cũng không biết bay." }
          ], ideas: [2] },
          { fig: { svg: figTimeline, caption: { en: "New Zealand: a timeline of arrivals", vi: "New Zealand: dòng thời gian các loài đến" }, wide: true } },
          { pts: [
            { en: "Nobody knows exactly when people first arrived – probably about 700 years ago.", vi: "Không ai biết chính xác con người đến lúc nào – có lẽ khoảng 700 năm trước." },
            { en: "They brought animals that did not belong there. Rats, for example, stowed away on their boats.", vi: "Họ mang theo những con vật không thuộc về nơi này. Ví dụ, chuột trốn theo thuyền của họ." },
            { en: "Rats now live in most of the country and eat birds' eggs and defenceless chicks.", vi: "Chuột nay sống ở hầu khắp đất nước, ăn trứng chim và chim non không có khả năng tự vệ." }
          ], ideas: [3] },
          { pts: [
            { en: "Later, farmers brought sheep to farm for wool and meat.", vi: "Sau đó, nông dân mang cừu đến để nuôi lấy len và thịt." },
            { en: "Rabbits came on sailing ships as food. They escaped and ate the grass in the sheep pastures.", vi: "Thỏ được mang theo trên thuyền buồm làm thức ăn. Chúng trốn thoát và ăn cỏ ở đồng cỏ nuôi cừu." },
            { en: "So people brought stoats from Europe to control the rabbits.", vi: "Vì thế người ta đưa chồn ecmin từ châu Âu sang để kiểm soát thỏ." }
          ], ideas: [4] },
          { fig: { svg: figStoat, caption: { en: "One introduction led to another", vi: "Đưa loài này vào dẫn đến đưa loài khác vào" } } },
          { pts: [
            { en: "Stoats have spread all over New Zealand. They are fierce hunters and breed rapidly.", vi: "Chồn ecmin đã lan khắp New Zealand. Chúng săn mồi dữ dằn và sinh sản nhanh." },
            { en: "They can kill birds much larger than themselves, and they eat ==almost 60% of kiwi chicks==.", vi: "Chúng giết được những con chim lớn hơn chúng nhiều, và ăn ==gần 60% số chim kiwi non==." },
            { en: "Stoats have made several native birds **extinct**, such as the laughing owl and the New Zealand thrush.", vi: "Chồn ecmin đã làm vài loài chim bản địa **tuyệt chủng (extinct)**, như cú cười và chim hét New Zealand." }
          ], ideas: [5] },
          { pts: [ { en: "People are trying to **eradicate** stoats (get rid of them completely), but it is very hard. The best they can do is control their numbers.", vi: "Người ta đang cố **diệt trừ tận gốc (eradicate)** chồn ecmin, nhưng rất khó. Điều làm được tốt nhất là kiểm soát số lượng của chúng." } ], ideas: [6] },
          { pts: [
            { en: "Scientists think ==53 species of native bird== have become extinct in New Zealand since humans arrived.", vi: "Các nhà khoa học cho rằng ==53 loài chim bản địa== ở New Zealand đã tuyệt chủng kể từ khi con người đến." },
            { en: "People hunting the birds caused some of this, but most was caused by introduced **invasive species**.", vi: "Một phần do con người săn bắt chim, nhưng phần lớn là do các **loài ngoại lai xâm hại (invasive species)** được đưa vào." }
          ], ideas: [7] },
          { q: [
            { en: "Explain in your own words what a 'native species' is.", vi: "Giải thích bằng lời của em 'loài bản địa' là gì." },
            { en: "Name some native species in your own country.", vi: "Kể tên một vài loài bản địa ở nước em." },
            { en: "Suggest why it is so hard to eradicate an introduced species once it has settled in a new place.", vi: "Gợi ý vì sao rất khó diệt trừ tận gốc một loài được đưa vào khi nó đã định cư ở nơi mới." }
          ] },

          { h: { en: "Activity 4.3.1: Why do some introduced species cause problems?", vi: "Hoạt động 4.3.1: Vì sao một số loài được đưa vào lại gây hại?" } },
          { pts: [
            { en: "Stoats normally live in Europe, where they are not a 'problem animal'.", vi: "Chồn ecmin vốn sống ở châu Âu, nơi chúng không phải 'con vật gây hại'." },
            { en: "With a partner, think of reasons why they are a problem in New Zealand but not in their native countries.", vi: "Cùng bạn, nghĩ lí do vì sao chúng gây hại ở New Zealand mà không gây hại ở quê gốc." },
            { en: "Share with the class and list all ideas on the board. Then shorten the list together: say ideas more simply and join ones that are the same.", vi: "Chia sẻ với cả lớp, ghi mọi ý lên bảng. Rồi cùng rút gọn danh sách: nói ý ngắn gọn hơn và gộp những ý giống nhau." }
          ], ideas: [8] },

          { h: { en: "Buffelgrass in the Sonoran Desert", vi: "Cỏ buffelgrass ở Sa mạc Sonoran" } },
          { pts: [
            { en: "Buffelgrass is native to Africa, Asia and the Middle East.", vi: "Cỏ buffelgrass có nguồn gốc ở châu Phi, châu Á và Trung Đông." },
            { en: "It was planted in Arizona in the 1930s as food for cattle. Now it is ==spreading fast through the Sonoran Desert==.", vi: "Nó được trồng ở Arizona vào những năm 1930 làm thức ăn cho gia súc. Nay nó ==lan rất nhanh khắp Sa mạc Sonoran==." },
            { en: "It grows in dense patches and takes water and nutrients from the soil.", vi: "Nó mọc thành từng đám dày và lấy nước cùng chất dinh dưỡng từ đất." }
          ], ideas: [9] },
          { q: [
            { en: "What do we call a plant, like buffelgrass, that grows in an ecosystem where it does not belong?", vi: "Ta gọi một loài cây như buffelgrass, mọc trong hệ sinh thái không phải của nó, là gì?" },
            { en: "Use your picture of Sonoran interactions from Topic 4.1 to suggest how buffelgrass could affect some native species.", vi: "Dùng bức tranh tương tác ở Sonoran em làm ở bài 4.1 để gợi ý buffelgrass có thể ảnh hưởng đến một số loài bản địa thế nào." }
          ] },

          { h: { en: "Project: Impact of an introduced species", vi: "Dự án: Tác động của một loài được đưa vào" } },
          { pts: [
            { en: "The project is about how people build and use science – and how using science can affect the environment of the whole world.", vi: "Dự án nói về cách con người xây dựng và sử dụng hiểu biết khoa học – và việc dùng khoa học có thể tác động đến môi trường toàn cầu." },
            { en: "In a group of three or four, find online a species that has been introduced into an ecosystem in your country.", vi: "Theo nhóm 3–4 bạn, tìm trên mạng một loài đã được đưa vào một hệ sinh thái ở nước em." },
            { en: "Where does it normally live? Why and when was it brought in? How has it affected ecosystems? Is it invasive here but not at home?", vi: "Nó vốn sống ở đâu? Vì sao và khi nào được đưa vào? Nó ảnh hưởng đến hệ sinh thái thế nào? Nó có xâm hại ở đây mà không xâm hại ở quê gốc không?" },
            { en: "Why did no one expect a problem at first? Are people trying to control it, and does everyone agree? Present what you find.", vi: "Vì sao lúc đầu không ai lường trước? Người ta có đang kiểm soát nó không, và mọi người có đồng ý không? Trình bày kết quả." }
          ], ideas: [10] }
        ],
        extend: [
          { src: 0, icon: "🐌", tag: { en: "Viet Nam", vi: "Việt Nam" }, q: { en: "Which invasive species cause trouble in Viet Nam?", vi: "Những loài ngoại lai xâm hại nào gây hại ở Việt Nam?" }, a: { en: "The golden apple snail eats young rice, giant mimosa takes over grassland at Tràm Chim, water hyacinth chokes canals, and the suckermouth catfish ==competes with native fish==.", vi: "Ốc bươu vàng phá lúa non, cây mai dương lấn đồng cỏ ở Tràm Chim, bèo tây phủ kín kênh rạch, và cá lau kiếng ==cạnh tranh với cá bản địa==." } },
          { src: 1, icon: "❓", tag: { en: "Think", vi: "Suy nghĩ" }, q: { en: "Why do newcomers often spread so fast?", vi: "Vì sao loài mới đến thường lan rất nhanh?" }, a: { en: "In a new place they often ==leave behind the enemies and diseases== that kept them in check at home, and the native species have never met them, so they have no defence.", vi: "Ở nơi mới chúng thường ==không còn kẻ thù và dịch bệnh== từng kìm hãm chúng ở quê gốc, còn loài bản địa chưa từng gặp chúng nên không có cách chống đỡ." } },
          { src: 2, icon: "🥝", tag: { en: "Conservation", vi: "Bảo tồn" }, q: { en: "Can New Zealand get rid of all its predators?", vi: "New Zealand có thể loại bỏ hết thú săn mồi không?" }, a: { en: "It is trying: 'Predator Free 2050' aims to remove rats, stoats and possums from the whole country, using traps, fences and ==predator-free islands==.", vi: "Họ đang cố: mục tiêu 'Predator Free 2050' là loại bỏ chuột, chồn ecmin và thú có túi possum khỏi cả nước, bằng bẫy, hàng rào và ==các đảo không có kẻ săn mồi==." } }
        ]
      },

      "4.4": {
        skip: [],
        defs: {
          "accumulate": { en: "to build up, little by little, over time", vi: "dồn lại, tăng dần từng chút theo thời gian" },
          "bioaccumulation": { en: "a substance building up inside one organism over its life, because it takes in more than it gets rid of", vi: "một chất dồn lại trong cơ thể MỘT sinh vật suốt đời, vì nó lấy vào nhiều hơn thải ra" },
          "biodegradable": { en: "able to be broken down by microorganisms, in the environment or inside an animal's body", vi: "có thể bị vi sinh vật phân huỷ, trong môi trường hoặc trong cơ thể động vật" },
          "biomagnification": { en: "the concentration of a substance getting higher at each step up a food chain", vi: "nồng độ một chất ngày càng cao hơn ở mỗi bậc đi lên của chuỗi thức ăn" },
          "insecticide": { en: "a chemical that kills insects", vi: "hoá chất giết côn trùng" },
          "persistent": { en: "not breaking down, so it stays in the environment for many years", vi: "không bị phân huỷ, nên tồn tại trong môi trường nhiều năm" },
          "toxic": { en: "poisonous: harmful to living things", vi: "có độc: gây hại cho sinh vật" },
          "decomposers": { en: "organisms such as bacteria and fungi that break down dead material and waste", vi: "sinh vật như vi khuẩn và nấm, phân huỷ xác và chất thải" }
        },
        blocks: [
          { h: { en: "Getting started", vi: "Khởi động" } },
          { key: { en: "Remember **decomposers** from Stage 7 before following a chemical along a food chain.", vi: "Nhớ lại **sinh vật phân giải (decomposers)** đã học ở lớp 7 trước khi theo dõi một hoá chất dọc chuỗi thức ăn." }, ideas: [0] },
          { q: [
            { en: "What is a decomposer?", vi: "Sinh vật phân giải là gì?" },
            { en: "Which kinds of substance can decomposers break down?", vi: "Sinh vật phân giải phân huỷ được những loại chất nào?" },
            { en: "Which kinds of substance can they NOT break down?", vi: "Chúng KHÔNG phân huỷ được những loại chất nào?" }
          ] },

          { h: { en: "DDT", vi: "DDT" } },
          { key: { en: "DDT is an **insecticide**: a chemical that ==kills insects==.", vi: "DDT là một **thuốc diệt côn trùng (insecticide)**: hoá chất ==giết côn trùng==." }, ideas: [1] },
          { pts: [
            { en: "DDT was first made in the 1940s.", vi: "DDT được sản xuất lần đầu vào những năm 1940." },
            { en: "It killed insects that spread disease – mosquitoes that carry malaria and fleas that carry typhus – and insects that eat crops.", vi: "Nó diệt côn trùng truyền bệnh – muỗi truyền sốt rét và bọ chét truyền sốt phát ban (typhus) – và côn trùng ăn hại mùa màng." },
            { en: "Nobody thought it could harm anything except insects. A 1940s photo shows a beach sprayed against mosquitoes – people included!", vi: "Không ai nghĩ nó có thể hại gì ngoài côn trùng. Một bức ảnh những năm 1940 cho thấy bãi biển được phun diệt muỗi – cả người trên đó!" }
          ], ideas: [1] },
          { pts: [
            { en: "DDT kills insects very well. But slowly people realised it also harmed animals that nobody wanted to kill.", vi: "DDT diệt côn trùng rất hiệu quả. Nhưng dần dần người ta nhận ra nó còn hại cả những con vật không ai muốn giết." },
            { en: "In 1962 the American author Rachel Carson wrote 'Silent Spring'. It showed DDT was killing birds as well as mosquitoes.", vi: "Năm 1962, nhà văn Mỹ Rachel Carson viết cuốn 'Silent Spring' (Mùa xuân im lặng), cho thấy DDT giết cả chim chứ không chỉ muỗi." },
            { en: "Her book made many people see that some insecticides, DDT among them, ==are very harmful to the environment==.", vi: "Cuốn sách giúp nhiều người thấy một số thuốc diệt côn trùng, trong đó có DDT, ==rất có hại cho môi trường==." },
            { en: "Scientists now understand how DDT harms ecosystems.", vi: "Ngày nay các nhà khoa học đã hiểu DDT gây hại cho hệ sinh thái như thế nào." }
          ], ideas: [2] },

          { h: { en: "DDT in food chains", vi: "DDT trong chuỗi thức ăn" } },
          { key: { en: "DDT is **persistent**: it does not break down, so it ==stays in the environment for many years==.", vi: "DDT **bền vững (persistent)**: nó không bị phân huỷ, nên ==tồn tại trong môi trường nhiều năm==." }, ideas: [3] },
          { pts: [
            { en: "Decomposers cannot break it down.", vi: "Sinh vật phân giải không phân huỷ được nó." },
            { en: "Sprayed DDT can be carried high into the air and blown a very long way from where it was used.", vi: "DDT khi phun có thể bị cuốn lên cao và bị gió mang đi rất xa nơi đã dùng." },
            { en: "Once DDT is inside an animal, ==it stays there for the animal's whole life==.", vi: "Khi DDT đã vào cơ thể một con vật, ==nó ở lại đó suốt đời con vật==." }
          ], ideas: [3] },
          { pts: [
            { en: "DDT is **toxic** (poisonous) to many kinds of animal.", vi: "DDT **độc (toxic)** với nhiều loài động vật." },
            { en: "For example, it makes the shells of birds' eggs ==very thin and easy to break==.", vi: "Ví dụ, nó làm vỏ trứng chim ==rất mỏng và dễ vỡ==." },
            { en: "An old photo shows ibis eggs that never hatched, because the mother ibis had DDT in her body.", vi: "Một bức ảnh cũ chụp trứng cò quăm (ibis) không nở, vì cò mẹ có DDT trong cơ thể." }
          ], ideas: [4] },
          { fig: { svg: figEggs, caption: { en: "DDT makes eggshells thin", vi: "DDT làm vỏ trứng mỏng đi" } } },

          { h: { en: "Think like a scientist: Modelling DDT in a food chain", vi: "Suy nghĩ như nhà khoa học: Mô hình hoá DDT trong chuỗi thức ăn" } },
          { key: { en: "A token game models what happens to DDT in the food chain insects → small birds → eagle.", vi: "Một trò chơi thẻ màu mô phỏng số phận DDT trong chuỗi côn trùng → chim nhỏ → đại bàng." }, ideas: [5] },
          { pts: [
            { en: "You need at least 25 people (30 is better), at least 200 blue, yellow and red tokens, a stopwatch, and a cup or small bag each.", vi: "Cần ít nhất 25 người (30 càng tốt), ít nhất 200 thẻ xanh, vàng, đỏ, đồng hồ bấm giờ, và mỗi người một cốc hoặc túi nhỏ." },
            { en: "Cards: one 'eagle', about 8 'small bird' and about 21 'insect', in a big bag. Everyone draws one card.", vi: "Thẻ vai: 1 'đại bàng', khoảng 8 'chim nhỏ' và khoảng 21 'côn trùng', để trong một túi lớn. Mỗi người bốc một thẻ." },
            { en: "Mark out an area (for example 25 m by 25 m – the size does not matter) and scatter the tokens in it.", vi: "Đánh dấu một khu đất (ví dụ 25 m × 25 m – kích thước không quan trọng) và rải thẻ màu trong đó." },
            { en: "On 'Go!', the insects feed by picking up tokens, one at a time. After 15–20 seconds: 'Stop!' Each insect counts its colours.", vi: "Khi hô 'Bắt đầu!', côn trùng 'ăn' bằng cách nhặt từng thẻ một. Sau 15–20 giây: 'Dừng!' Mỗi côn trùng đếm thẻ từng màu." }
          ], ideas: [5] },
          { pts: [
            { en: "Next, small birds 'eat' insects by tapping a shoulder. The insect tips its tokens into the bird's bag – one insect at a time.", vi: "Tiếp theo, chim nhỏ 'ăn' côn trùng bằng cách chạm vai. Côn trùng đổ thẻ vào túi chim – mỗi lần một côn trùng." },
            { en: "After 15–20 seconds the insects leave the area, and each small bird's colours are counted and recorded.", vi: "Sau 15–20 giây, côn trùng ra khỏi khu đất, và số thẻ từng màu của mỗi chim nhỏ được đếm và ghi lại." },
            { en: "Then the eagle feeds on the small birds in the same way. Back in class, all results go on the board.", vi: "Rồi đại bàng 'ăn' chim nhỏ theo cách tương tự. Về lớp, mọi kết quả được ghi lên bảng." }
          ], ideas: [6] },
          { fig: { svg: figTokens, caption: { en: "The food chain of the token game", vi: "Chuỗi thức ăn của trò chơi thẻ màu" } } },
          { q: [
            { en: "Work out the mean number of red tokens an 'insect' collected, and the mean for a 'small bird'. How many did the 'eagle' get?", vi: "Tính số thẻ đỏ trung bình mà một 'côn trùng' thu được, và trung bình của một 'chim nhỏ'. 'Đại bàng' có bao nhiêu thẻ đỏ?" },
            { en: "Copy and complete the food chain above using your results.", vi: "Chép và hoàn thành chuỗi thức ăn ở trên bằng kết quả của em." },
            { en: "Explain why the mean number of red tokens per animal goes up along the food chain.", vi: "Giải thích vì sao số thẻ đỏ trung bình mỗi con tăng dần dọc chuỗi thức ăn." },
            { en: "If red tokens stand for DDT, what happens to the DDT in an animal's body up the food chain? Why?", vi: "Nếu thẻ đỏ là DDT, lượng DDT trong cơ thể con vật thay đổi thế nào khi đi lên chuỗi thức ăn? Vì sao?" },
            { en: "Is this a good model of a real ecosystem? Explain your answer.", vi: "Đây có phải mô hình tốt cho một hệ sinh thái thật không? Giải thích." }
          ] },

          { h: { en: "Bioaccumulation and biomagnification", vi: "Tích luỹ sinh học và khuếch đại sinh học" } },
          { key: { en: "DDT builds up inside every animal that takes it in.", vi: "DDT dồn lại trong cơ thể mọi con vật nhận nó vào." }, ideas: [7] },
          { pts: [
            { en: "Imagine DDT sprayed onto water. Tiny algae take some in; shrimps eat algae, fish eat shrimps, and cormorants (fish-eating birds) eat fish.", vi: "Tưởng tượng DDT được phun xuống nước. Tảo nhỏ hấp thụ một ít; tôm ăn tảo, cá ăn tôm, và chim cốc (chim ăn cá) ăn cá." },
            { en: "All the DDT in all the algae a shrimp eats in its life **accumulates** – builds up – in its body.", vi: "Toàn bộ DDT trong mọi con tảo một con tôm ăn suốt đời **tích tụ (accumulates)** – dồn lại – trong cơ thể nó." },
            { en: "The longer it lives and the more DDT it takes in, the more DDT its body holds. This is **bioaccumulation**.", vi: "Sống càng lâu và ăn vào càng nhiều DDT thì cơ thể chứa càng nhiều DDT. Đó là **tích luỹ sinh học (bioaccumulation)**." }
          ], ideas: [7] },
          { pts: [
            { en: "All the DDT from all the shrimps a fish eats builds up in the fish.", vi: "Toàn bộ DDT từ mọi con tôm mà một con cá ăn dồn lại trong con cá." },
            { en: "In the end, all the DDT from every fish a cormorant eats in its lifetime builds up in the cormorant.", vi: "Cuối cùng, toàn bộ DDT từ mọi con cá một con chim cốc ăn suốt đời dồn lại trong chim cốc." }
          ], ideas: [8] },
          { pts: [
            { en: "So the concentration of DDT in animals' bodies ==rises as you go up the food chain==. This is **biomagnification**.", vi: "Vì vậy nồng độ DDT trong cơ thể động vật ==tăng dần khi đi lên chuỗi thức ăn==. Đó là **khuếch đại sinh học (biomagnification)**." },
            { en: "Concentration is measured in parts per million (ppm): the grams of DDT in one million grams of the organisms.", vi: "Nồng độ đo bằng phần triệu (ppm): số gam DDT trong một triệu gam sinh vật." },
            { en: "The book's chain: water 0.00005 ppm, protoctists 0.04 ppm, shrimps 0.16 ppm, minnows 0.50 ppm, cormorants 26.40 ppm.", vi: "Chuỗi trong sách: nước 0.00005 ppm, sinh vật nguyên sinh 0.04 ppm, tôm 0.16 ppm, cá tuế 0.50 ppm, chim cốc 26.40 ppm." }
          ], ideas: [9] },
          { fig: { svg: figPpm, caption: { en: "DDT concentration along a water food chain (the book's numbers)", vi: "Nồng độ DDT dọc một chuỗi thức ăn dưới nước (số liệu trong sách)" }, wide: true } },
          { q: [
            { en: "How many times greater is the DDT concentration in a cormorant than in a minnow?", vi: "Nồng độ DDT trong chim cốc lớn gấp bao nhiêu lần trong cá tuế?" },
            { en: "In your own words, explain why the cormorant's concentration is greater than the minnow's.", vi: "Bằng lời của em, giải thích vì sao nồng độ trong chim cốc lớn hơn trong cá tuế." }
          ] },
          { fig: { svg: figTwo, caption: { en: "Two words that are easy to mix up", vi: "Hai thuật ngữ dễ nhầm lẫn" }, wide: true } },
          { q: [ { en: "People often confuse bioaccumulation and biomagnification. How will you remember the difference?", vi: "Nhiều người hay nhầm tích luỹ sinh học với khuếch đại sinh học. Em sẽ ghi nhớ sự khác nhau thế nào?" } ] },

          { h: { en: "Activity 4.4.1: Biodegradable insecticides", vi: "Hoạt động 4.4.1: Thuốc diệt côn trùng phân huỷ sinh học được" } },
          { key: { en: "Some insecticides are **biodegradable**: microorganisms in the environment or in an animal's body ==can break them down==.", vi: "Một số thuốc diệt côn trùng **phân huỷ sinh học được (biodegradable)**: vi sinh vật trong môi trường hoặc trong cơ thể động vật ==phân huỷ được chúng==." }, ideas: [10] },
          { q: [
            { en: "In a group of three: do you think biodegradable insecticides show biomagnification? Explain why.", vi: "Theo nhóm ba bạn: em có nghĩ thuốc diệt côn trùng phân huỷ sinh học được gây khuếch đại sinh học không? Giải thích." },
            { en: "Why doesn't everyone stop using DDT and change to biodegradable insecticides?", vi: "Vì sao không phải ai cũng ngừng dùng DDT để chuyển sang thuốc phân huỷ sinh học được?" }
          ] }
        ],
        extend: [
          { src: 0, icon: "🐟", tag: { en: "Health", vi: "Sức khoẻ" }, q: { en: "Can other poisons build up in food chains too?", vi: "Chất độc khác có dồn lên trong chuỗi thức ăn không?" }, a: { en: "Yes – mercury. Big, long-lived predatory fish such as large tuna and swordfish hold more mercury than small fish, so ==pregnant women are told to eat less of them==.", vi: "Có – thuỷ ngân. Cá săn mồi lớn, sống lâu như cá ngừ lớn, cá kiếm chứa nhiều thuỷ ngân hơn cá nhỏ, nên ==phụ nữ mang thai được khuyên ăn ít các loại cá này==." } },
          { src: 1, icon: "🦅", tag: { en: "History", vi: "Lịch sử" }, q: { en: "Did the bald eagles come back after DDT was banned?", vi: "Đại bàng đầu trắng có phục hồi sau khi DDT bị cấm không?" }, a: { en: "Yes. The USA banned DDT in 1972. Bald eagles, once rare because of thin eggshells, ==recovered== and are no longer listed as endangered.", vi: "Có. Mỹ cấm DDT năm 1972. Đại bàng đầu trắng, từng hiếm vì trứng vỏ mỏng, đã ==phục hồi== và không còn bị xếp vào nhóm nguy cấp." } },
          { src: 2, icon: "🇻🇳", tag: { en: "Viet Nam", vi: "Việt Nam" }, q: { en: "Was DDT ever used in Viet Nam?", vi: "Việt Nam từng dùng DDT không?" }, a: { en: "Yes, to fight malaria. DDT is banned now, but some old pesticide stores have ==left polluted soil that must be cleaned up==.", vi: "Có, để phòng chống sốt rét. Nay DDT đã bị cấm, nhưng một số kho thuốc trừ sâu cũ ==để lại đất ô nhiễm cần xử lý==." } }
        ]
      }
    }
  });
})();

// 📖 Book pages — Unit 1 Cells (Science 7). Format: BOOKPAGE_GUIDE.md
// Our own wording of Learner's Book pages 2–19; diagrams drawn for this game after the book's labelled diagrams.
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
  function el(cx, cy, rx, ry, fill, extra) {
    return "<ellipse cx=\"" + cx + "\" cy=\"" + cy + "\" rx=\"" + rx + "\" ry=\"" + ry + "\" fill=\"" + fill + "\" " + INK + " stroke-width=\"0.6\"" + (extra || "") + "/>";
  }
  var WALL = "#e0a96d", CYTO = "#dbeaf7", VAC = "#f6fbff", GREEN = "#5cb85c", NUC = "#7b5cb0", MITO = "#c9c9c9";
  function chloro(x, y) { return el(x, y, 5, 9, GREEN); }
  function mito(x, y) { return el(x, y, 3.5, 6, MITO); }

  // a box-shaped plant cell from a leaf (used for the leaf cell and the palisade cell)
  function leafCell(dx) {
    var s = "<g transform=\"translate(" + dx + ",0)\">" +
      "<rect x=\"0\" y=\"15\" width=\"80\" height=\"200\" rx=\"12\" fill=\"" + CYTO + "\" stroke=\"" + WALL + "\" stroke-width=\"5\"/>" +
      "<rect x=\"4\" y=\"19\" width=\"72\" height=\"192\" rx=\"9\" fill=\"none\" " + INK + " stroke-width=\"0.7\"/>" +
      "<rect x=\"22\" y=\"35\" width=\"36\" height=\"160\" rx=\"14\" fill=\"" + VAC + "\" " + INK + " stroke-width=\"0.6\"/>";
    [[12, 45], [12, 100], [12, 185], [68, 55], [68, 105], [68, 175], [40, 203]].forEach(function (p) { s += chloro(p[0], p[1]); });
    s += mito(12, 72) + mito(68, 140) + el(13, 142, 6, 12, NUC) + "</g>";
    return s;
  }

  // ---------- 1.1 ----------
  var figLeafPhoto = (function () {
    var s = "";
    [[0, 0], [70, 0], [140, 0], [-35, 50], [35, 50], [105, 50], [175, 50]].forEach(function (c) {
      s += "<rect x=\"" + (c[0] + 10) + "\" y=\"" + (c[1] + 8) + "\" width=\"66\" height=\"46\" rx=\"6\" fill=\"#eef7d8\" stroke=\"#8bbf4a\" stroke-width=\"3\"/>";
      for (var i = 0; i < 6; i++) s += "<circle cx=\"" + (c[0] + 20 + i * 9) + "\" cy=\"" + (c[1] + (i % 2 ? 16 : 46)) + "\" r=\"3\" fill=\"" + GREEN + "\"/>";
    });
    return svg("0 0 300 112", s +
      lab(120, 32, 260, 30, "one cell", "một tế bào"));
  })();

  var figLeafCell = svg("0 0 300 230", leafCell(110) +
    lab(110, 30, 98, 30, "cell wall", "thành tế bào", "end") +
    lab(114, 85, 98, 85, "cell membrane", "màng tế bào", "end") +
    lab(122, 122, 98, 122, "cytoplasm", "tế bào chất", "end") +
    lab(122, 148, 98, 175, "nucleus", "nhân", "end") +
    lab(150, 80, 202, 80, "sap vacuole", "không bào", "start") +
    lab(183, 106, 202, 110, "chloroplast", "lục lạp", "start") +
    lab(181, 141, 202, 145, "mitochondrion", "ti thể", "start"));

  var figMicroscope = svg("-40 0 380 222",
    "<rect x=\"60\" y=\"196\" width=\"115\" height=\"14\" rx=\"4\" fill=\"#e5e5e5\" " + INK + " stroke-width=\"0.8\"/>" +
    "<path d=\"M95 196 L95 150 Q80 92 126 50 L136 60 Q102 98 110 150 L110 196 Z\" fill=\"#ececec\" " + INK + " stroke-width=\"0.8\"/>" +
    "<rect x=\"140\" y=\"22\" width=\"24\" height=\"78\" fill=\"#d9d9d9\" " + INK + " stroke-width=\"0.8\"/>" +
    "<rect x=\"145\" y=\"5\" width=\"14\" height=\"18\" fill=\"#8a8a8a\" " + INK + " stroke-width=\"0.8\"/>" +
    "<rect x=\"134\" y=\"100\" width=\"36\" height=\"8\" fill=\"#8a8a8a\" " + INK + " stroke-width=\"0.8\"/>" +
    "<rect x=\"138\" y=\"108\" width=\"7\" height=\"10\" fill=\"#bbb\" " + INK + " stroke-width=\"0.6\"/>" +
    "<rect x=\"148\" y=\"108\" width=\"7\" height=\"14\" fill=\"#bbb\" " + INK + " stroke-width=\"0.6\"/>" +
    "<rect x=\"158\" y=\"108\" width=\"7\" height=\"18\" fill=\"#bbb\" " + INK + " stroke-width=\"0.6\"/>" +
    "<rect x=\"105\" y=\"136\" width=\"88\" height=\"8\" fill=\"#555\" " + INK + " stroke-width=\"0.6\"/>" +
    "<ellipse cx=\"150\" cy=\"172\" rx=\"13\" ry=\"4\" fill=\"#cfe3f3\" " + INK + " stroke-width=\"0.8\"/>" +
    "<circle cx=\"122\" cy=\"66\" r=\"6\" fill=\"#999\" " + INK + " stroke-width=\"0.6\"/>" +
    "<circle cx=\"118\" cy=\"84\" r=\"3.5\" fill=\"#999\" " + INK + " stroke-width=\"0.6\"/>" +
    lab(159, 12, 205, 12, "eyepiece", "thị kính") +
    lab(117, 63, 100, 40, "coarse focussing knob", "ốc chỉnh thô", "end") +
    lab(115, 85, 100, 62, "fine focussing knob", "ốc chỉnh tinh", "end") +
    lab(165, 122, 205, 92, "high-power objective lens", "vật kính lớn (phóng to nhiều)") +
    lab(155, 120, 205, 106, "medium-power objective lens", "vật kính vừa") +
    lab(145, 116, 205, 120, "low-power objective lens", "vật kính nhỏ (phóng to ít)") +
    lab(193, 140, 205, 140, "microscope stage", "bàn kính") +
    lab(163, 172, 205, 172, "mirror", "gương"));

  // ---------- 1.2 ----------
  var figAnimalCell = svg("0 0 280 150",
    el(100, 75, 90, 60, CYTO, " stroke-width=\"0.9\"") +
    mito(60, 50) + mito(110, 38) + mito(70, 108) + mito(160, 105) + mito(45, 85) +
    el(115, 82, 18, 11, NUC) +
    lab(172, 40, 200, 30, "cell membrane", "màng tế bào") +
    lab(150, 60, 200, 60, "cytoplasm", "tế bào chất") +
    lab(133, 82, 200, 90, "nucleus", "nhân") +
    lab(164, 107, 200, 118, "mitochondrion", "ti thể"));

  // ---------- 1.3 ----------
  var figRbc = svg("0 0 220 110",
    "<circle cx=\"55\" cy=\"55\" r=\"40\" fill=\"#ef7d6b\" " + INK + " stroke-width=\"0.8\"/>" +
    "<circle cx=\"55\" cy=\"55\" r=\"20\" fill=\"#fbd7c8\"/>" +
    lab(94, 45, 125, 40, "cell membrane", "màng tế bào") +
    lab(82, 62, 125, 72, "cytoplasm", "tế bào chất"));

  var figNeurone = (function () {
    var dend = "";
    [[44, 52, 22, 38], [44, 52, 30, 28], [50, 84, 34, 104], [50, 84, 26, 92], [70, 86, 78, 108], [66, 46, 74, 24], [66, 46, 86, 34], [40, 70, 16, 66]].forEach(function (d) {
      dend += "<line x1=\"" + d[0] + "\" y1=\"" + d[1] + "\" x2=\"" + d[2] + "\" y2=\"" + d[3] + "\" " + INK + " stroke-width=\"1.4\"/>";
    });
    return svg("0 0 320 130",
      dend +
      "<path d=\"M40 70 Q44 48 62 46 Q80 50 84 64 L280 63 L280 67 L84 68 Q78 88 60 88 Q42 86 40 70 Z\" fill=\"" + CYTO + "\" " + INK + " stroke-width=\"0.9\"/>" +
      "<path d=\"M280 65 L298 50 M280 65 L302 65 M280 65 L298 80\" " + INK + " stroke-width=\"1.2\" fill=\"none\"/>" +
      el(58, 67, 6, 6, NUC) +
      lab(58, 66, 42, 16, "nucleus", "nhân", "above") +
      lab(70, 60, 100, 16, "cytoplasm", "tế bào chất", "above") +
      lab(84, 63, 150, 40, "cell membrane", "màng tế bào") +
      lab(32, 100, 120, 110, "dendrite", "sợi nhánh") +
      lab(210, 66, 225, 104, "axon", "sợi trục"));
  })();

  var figCiliated = (function () {
    var c = "";
    for (var x = 43; x <= 97; x += 4) c += "<path d=\"M" + x + " 40 Q" + (x + 2) + " 26 " + (x + 7) + " 16\" fill=\"none\" " + INK + " stroke-width=\"0.8\"/>";
    return svg("0 0 230 170", c +
      "<rect x=\"40\" y=\"40\" width=\"60\" height=\"120\" rx=\"6\" fill=\"" + CYTO + "\" " + INK + " stroke-width=\"0.9\"/>" +
      el(70, 100, 7, 14, NUC) +
      lab(100, 22, 130, 22, "cilia", "lông rung") +
      lab(100, 60, 130, 60, "cell membrane", "màng tế bào") +
      lab(77, 100, 130, 100, "nucleus", "nhân") +
      lab(90, 135, 130, 135, "cytoplasm", "tế bào chất"));
  })();

  var figRootHair = svg("-40 0 370 150",
    "<path d=\"M110 10 H150 V60 H290 Q305 72 290 85 H150 V140 H110 Z\" fill=\"" + CYTO + "\" stroke=\"" + WALL + "\" stroke-width=\"5\"/>" +
    "<path d=\"M114 14 H146 V64 H288 Q299 72 288 81 H146 V136 H114 Z\" fill=\"none\" " + INK + " stroke-width=\"0.7\"/>" +
    "<path d=\"M122 24 H138 V69 H278 Q286 72 278 76 H138 V126 H122 Z\" fill=\"" + VAC + "\" " + INK + " stroke-width=\"0.6\"/>" +
    el(132, 18, 6, 3.5, NUC) +
    lab(110, 32, 95, 32, "cell wall", "thành tế bào", "end") +
    lab(114, 56, 95, 56, "cell membrane", "màng tế bào", "end") +
    lab(118, 92, 95, 92, "cytoplasm", "tế bào chất", "end") +
    lab(128, 116, 95, 120, "large vacuole (cell sap)", "không bào lớn chứa dịch tế bào", "end") +
    lab(137, 18, 175, 18, "nucleus", "nhân"));

  var figPalisade = svg("0 0 260 230", leafCell(60) +
    lab(140, 25, 160, 25, "cell wall", "thành tế bào") +
    lab(136, 60, 160, 60, "cell membrane", "màng tế bào") +
    lab(131, 140, 160, 95, "mitochondrion", "ti thể") +
    lab(126, 125, 160, 128, "cytoplasm", "tế bào chất") +
    lab(133, 175, 160, 160, "chloroplast", "lục lạp") +
    lab(73, 146, 160, 195, "nucleus", "nhân"));

  // ---------- 1.4 ----------
  var figOnion = (function () {
    var s = "";
    [[5, 5, 70], [75, 5, 70], [145, 5, 70], [5, 45, 35], [40, 45, 70], [110, 45, 70], [180, 45, 35], [5, 85, 70], [75, 85, 70], [145, 85, 70]].forEach(function (c, i) {
      s += "<rect x=\"" + c[0] + "\" y=\"" + c[1] + "\" width=\"" + c[2] + "\" height=\"40\" fill=\"" + CYTO + "\" stroke=\"" + WALL + "\" stroke-width=\"3\"/>";
      s += el(c[0] + (i % 2 ? c[2] - 10 : 10), c[1] + (i % 3 ? 12 : 28), 5, 5, NUC);
    });
    return svg("0 0 300 130", s +
      lab(215, 30, 232, 30, "cell wall", "thành tế bào") +
      lab(194, 72, 232, 62, "nucleus", "nhân") +
      lab(190, 105, 232, 100, "cytoplasm", "tế bào chất"));
  })();

  var figEpithelium = (function () {
    var s = "";
    for (var i = 0; i < 7; i++) {
      var x = 50 + i * 30;
      for (var k = 0; k < 6; k++) s += "<path d=\"M" + (x + 3 + k * 5) + " 35 Q" + (x + 5 + k * 5) + " 24 " + (x + 9 + k * 5) + " 16\" fill=\"none\" " + INK + " stroke-width=\"0.7\"/>";
      s += "<rect x=\"" + x + "\" y=\"35\" width=\"30\" height=\"65\" rx=\"4\" fill=\"" + CYTO + "\" " + INK + " stroke-width=\"0.8\"/>";
      s += el(x + 15, 62 + (i % 3) * 8, 4, 8, NUC);
    }
    return svg("0 0 300 110", s +
      lab(65, 62, 40, 50, "nucleus", "nhân", "end") +
      lab(262, 22, 270, 22, "cilia", "lông rung"));
  })();

  var figLeaf = (function () {
    // shared styles on groups keep this drawing small
    var epi = "", pal = "", dots = "", spo = "";
    for (var x = 10; x < 270; x += 20) epi += "<rect x=\"" + x + "\" y=\"8\" width=\"20\" height=\"12\"/><rect x=\"" + x + "\" y=\"133\" width=\"20\" height=\"12\"/>";
    for (var p = 10; p < 270; p += 13) {
      pal += "<rect x=\"" + (p + 1) + "\" y=\"21\" width=\"11\" height=\"50\" rx=\"4\"/>";
      dots += "<circle cx=\"" + (p + 5) + "\" cy=\"32\"/><circle cx=\"" + (p + 8) + "\" cy=\"54\"/>";
    }
    for (var q = 0; q < 11; q++) {
      var cx = 22 + q * 23, cy = q % 2 ? 90 : 113;
      spo += "<ellipse cx=\"" + cx + "\" cy=\"" + cy + "\" rx=\"11\" ry=\"9\"/>";
      dots += "<circle cx=\"" + (cx - 4) + "\" cy=\"" + cy + "\"/><circle cx=\"" + (cx + 4) + "\" cy=\"" + (cy - 2) + "\"/>";
    }
    var g = function (attrs, body) { return "<g " + attrs + ">" + body + "</g>"; };
    return svg("0 0 380 152", "<rect x=\"10\" y=\"71\" width=\"260\" height=\"62\" fill=\"#fbf8e6\"/>" +
      g("fill=\"#f3eec8\" " + INK + " stroke-width=\"0.5\"", epi) +
      g("fill=\"" + CYTO + "\" " + INK + " stroke-width=\"0.5\"", pal + spo) +
      g("fill=\"" + GREEN + "\"", dots.replace(/"\/>/g, "\" r=\"2.3\"/>")) +
      lab(270, 14, 285, 14, "upper epidermis", "biểu bì trên") +
      lab(270, 46, 285, 46, "palisade layer", "lớp mô giậu") +
      lab(270, 102, 285, 102, "spongy layer", "lớp mô xốp") +
      lab(270, 139, 285, 139, "lower epidermis", "biểu bì dưới"));
  })();

  // Each part: its heading, ONE 💡 key idea, then short points (one fact each); ==…== marks the words to remember.
  (window.GAME_PAGE = window.GAME_PAGE || []).push({
    book: "s7", unit: 1,
    sections: {
      // ======================= 1.1 Plant cells =======================
      "1.1": {
        defs: {
          "cell": { en: "the smallest living unit; every living thing is built from cells", vi: "đơn vị sống nhỏ nhất; mọi sinh vật đều được xây từ tế bào" },
          "magnifies": { en: "makes something look bigger than it really is", vi: "làm cho vật trông to hơn kích thước thật" },
          "cell wall": { en: "the strong, stiff layer around a plant cell that keeps the cell in shape", vi: "lớp chắc, cứng bao quanh tế bào thực vật, giữ cho tế bào đúng hình dạng" },
          "cellulose": { en: "the tough substance that plant cell walls are made of", vi: "chất dai, chắc tạo nên thành tế bào thực vật" },
          "cell membrane": { en: "the very thin, bendy layer around every cell; it controls what goes into and out of the cell", vi: "lớp rất mỏng, mềm bao quanh mọi tế bào; nó kiểm soát các chất đi vào và đi ra khỏi tế bào" },
          "cytoplasm": { en: "the clear jelly inside a cell, where the chemical reactions that keep the cell alive happen", vi: "chất như thạch trong bên trong tế bào, nơi xảy ra các phản ứng hoá học giữ cho tế bào sống" },
          "nucleus": { en: "the part of a cell that controls everything the cell does", vi: "bộ phận của tế bào điều khiển mọi hoạt động của tế bào" },
          "sap vacuole": { en: "a big space in a plant cell, full of cell sap: water with sugars and other substances dissolved in it", vi: "khoang lớn trong tế bào thực vật, chứa dịch tế bào: nước có hoà tan đường và các chất khác" },
          "chloroplast": { en: "a green part of a plant cell where the plant makes its food; it contains chlorophyll", vi: "bộ phận màu xanh của tế bào thực vật, nơi cây tạo ra thức ăn; nó chứa diệp lục" },
          "chlorophyll": { en: "the green substance inside chloroplasts", vi: "chất màu xanh bên trong lục lạp" },
          "mitochondrion": { en: "a tiny part of a cell where energy is released from food (more than one: mitochondria)", vi: "bộ phận nhỏ của tế bào, nơi năng lượng được giải phóng từ thức ăn (số nhiều: mitochondria)" },
          "limitations": { en: "the weak points of a model: the ways it is not like the real thing", vi: "điểm yếu của mô hình: những chỗ nó không giống vật thật" }
        },
        blocks: [
          { h: { en: "Cells", vi: "Tế bào" } },
          { key: { en: "Every living organism is made of ==**cells**==, far too small to see with your eyes alone.",
                   vi: "Mọi sinh vật đều được cấu tạo từ ==**tế bào (cell)**==, nhỏ đến mức mắt thường không nhìn thấy." }, ideas: [0] },
          { pts: [
            { en: "Under a microscope, part of a plant looks like lots of tiny 'boxes': each box is a cell.",
              vi: "Dưới kính hiển vi, một phần của cây trông như rất nhiều “chiếc hộp” tí hon: mỗi hộp là một tế bào." },
            { en: "A microscope **magnifies**: cells look much larger than they really are.",
              vi: "Kính hiển vi **phóng to (magnifies)**: tế bào trông lớn hơn nhiều so với thật." }
          ], ideas: [0] },
          { fig: { svg: figLeafPhoto, photo: {"src": "img/s7/u1-1.webp", "w": 800, "h": 600, "by": "Juan Carlos Fonseca Mata", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Chloroplasts_-_Microscopic_view_of_Elodea_canadensis.jpg", "labels": [{"en": "one cell", "vi": "một tế bào", "at": [44, 31], "to": [50, 12]}, {"en": "cell wall", "vi": "thành tế bào", "at": [31, 33], "to": [16, 48]}, {"en": "chloroplasts", "vi": "lục lạp", "at": [75, 30], "to": [82, 46]}]}, caption: { en: "Part of a leaf as it looks through a microscope", vi: "Một phần chiếc lá nhìn qua kính hiển vi" } } },

          { h: { en: "Parts of a plant cell", vi: "Các bộ phận của tế bào thực vật" } },
          { key: { en: "A plant cell has seven parts, each with its own job.",
                   vi: "Tế bào thực vật có bảy bộ phận, mỗi bộ phận có một việc riêng." } },
          { fig: { svg: figLeafCell, photo: {"src": "img/s7/p1-plantcell.webp", "w": 960, "h": 480, "by": "Andrei Savitsky", "lic": "CC BY 4.0", "page": "https://commons.wikimedia.org/wiki/File:Листик_мха_под_микроскопом.jpg", "labels": [{"en": "cell wall", "vi": "thành tế bào", "at": [40, 35], "to": [22, 22]}, {"en": "chloroplast", "vi": "lục lạp", "at": [50.5, 31], "to": [66, 18]}, {"en": "sap vacuole", "vi": "không bào", "at": [34, 48], "to": [22, 70]}]}, caption: { en: "A cell from a leaf", vi: "Một tế bào lá" } } },
          { pts: [
            { en: "**Cell wall**: strong and stiff, it ==keeps the cell in shape==. Every plant cell has one.",
              vi: "**Thành tế bào (cell wall)**: chắc và cứng, ==giữ cho tế bào đúng hình dạng==. Mọi tế bào thực vật đều có." },
            { en: "It is made of **cellulose**.",
              vi: "Nó làm bằng **cellulose (cellulose)**." }
          ], ideas: [1] },
          { pts: [
            { en: "**Cell membrane**: very thin and bendy, like a soap bubble's skin. Every cell has one.",
              vi: "**Màng tế bào (cell membrane)**: rất mỏng và mềm, như vỏ bong bóng xà phòng. Mọi tế bào đều có." },
            { en: "In a plant cell it lies just inside the cell wall.",
              vi: "Ở tế bào thực vật, màng nằm sát mặt trong thành tế bào." },
            { en: "It ==controls what enters and leaves the cell==.",
              vi: "Màng ==kiểm soát các chất đi vào và đi ra khỏi tế bào==." }
          ], ideas: [2] },
          { pts: [
            { en: "**Cytoplasm**: a clear jelly, in every cell. Its chemical reactions keep the cell alive.",
              vi: "**Tế bào chất (cytoplasm)**: chất như thạch trong, có ở mọi tế bào. Các phản ứng hoá học trong nó giữ cho tế bào sống." },
            { en: "**Nucleus**: controls everything the cell does. Most cells have one.",
              vi: "**Nhân (nucleus)**: điều khiển mọi hoạt động của tế bào. Hầu hết tế bào đều có." }
          ], ideas: [3] },
          { pts: [
            { en: "**Sap vacuole**: a big space full of cell sap – water with sugars and other substances dissolved in it.",
              vi: "**Không bào (sap vacuole)**: khoang lớn chứa đầy dịch tế bào (cell sap) – nước có hoà tan đường và các chất khác." }
          ], ideas: [4] },
          { pts: [
            { en: "**Chloroplasts**: where the plant makes its food. Cells that get sunlight often have them.",
              vi: "**Lục lạp (chloroplast)**: nơi cây tạo ra thức ăn. Tế bào nhận được ánh sáng thường có lục lạp." },
            { en: "They are green because they contain a green substance, **chlorophyll**.",
              vi: "Lục lạp có màu xanh vì chứa một chất màu xanh là **diệp lục (chlorophyll)**." },
            { en: "Mitochondria (one: **mitochondrion**): energy is released from food here. Every plant cell has them.",
              vi: "Ti thể (số ít: **ti thể (mitochondrion)**): nơi năng lượng được giải phóng từ thức ăn. Mọi tế bào thực vật đều có." }
          ], ideas: [5] },
          { q: [
            { en: "Look at the picture of the leaf cells. What do you think the small green circles inside them are? Why are they green, and what goes on inside them?",
              vi: "Nhìn hình các tế bào lá. Theo em, những chấm tròn nhỏ màu xanh bên trong là gì? Vì sao chúng có màu xanh, và điều gì diễn ra bên trong chúng?" },
            { en: "Give four ways in which a cell wall is different from a cell membrane.",
              vi: "Nêu bốn điểm khác nhau giữa thành tế bào và màng tế bào." },
            { en: "What have you done to help you remember the difference between a cell wall and a cell membrane? Has it worked?",
              vi: "Em đã làm gì để nhớ sự khác nhau giữa thành tế bào và màng tế bào? Cách đó có hiệu quả không?" }
          ] },

          { h: { en: "Making a model of a plant cell", vi: "Làm mô hình tế bào thực vật" } },
          { key: { en: "A model helps you picture a plant cell, but every model has **limitations**.",
                   vi: "Mô hình giúp em hình dung tế bào thực vật, nhưng mô hình nào cũng có **hạn chế (limitations)**." }, ideas: [6] },
          { pts: [
            { en: "Work in a group of three or four.",
              vi: "Làm theo nhóm 3–4 bạn." },
            { en: "Useful things: clear or cardboard boxes, plastic bags (some with water, some empty) and food wrap.",
              vi: "Vật liệu: hộp trong suốt hoặc hộp các-tông, túi ni lông (túi đựng nước, túi rỗng) và màng bọc thực phẩm." },
            { en: "Also: green peas, beads or grapes, purple grapes and coloured modelling clay.",
              vi: "Thêm: đậu, hạt cườm hoặc nho xanh, nho tím và đất nặn màu." },
            { en: "Explain your model, compare it with other groups' and discuss ==how well it represents a real cell==.",
              vi: "Giải thích mô hình, so sánh với các nhóm khác và bàn xem ==nó giống tế bào thật đến mức nào==." }
          ], ideas: [6] },

          { h: { en: "Microscopes", vi: "Kính hiển vi" } },
          { key: { en: "Scientists use a ==microscope== to see very small objects.",
                   vi: "Các nhà khoa học dùng ==kính hiển vi (microscope)== để nhìn những vật rất nhỏ." }, ideas: [7] },
          { fig: { svg: figMicroscope, photo: {"src": "img/s7/p1-microscope.webp", "w": 800, "h": 970, "by": "Amada44", "lic": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Olympus_CH2_microscope_3.jpg", "labels": [{"en": "eyepiece", "vi": "thị kính", "at": [18, 8], "to": [12, 2.5]}, {"en": "objective lenses", "vi": "vật kính", "at": [31, 40], "to": [13, 33]}, {"en": "stage", "vi": "bàn kính", "at": [22, 48], "to": [9, 56]}, {"en": "focussing knob", "vi": "ốc chỉnh", "at": [80, 65], "to": [86, 52]}, {"en": "light source", "vi": "nguồn sáng", "at": [42, 78], "to": [15, 76]}]}, caption: { en: "A microscope", vi: "Kính hiển vi" } } },
          { pts: [
            { en: "Eyepiece: you look down it.",
              vi: "Thị kính: em nhìn qua đó." },
            { en: "Coarse and fine focussing knobs: make the picture sharp.",
              vi: "Ốc chỉnh thô và ốc chỉnh tinh: làm cho hình rõ nét." },
            { en: "Three objective lenses: low, medium and high power.",
              vi: "Ba vật kính: nhỏ, vừa và lớn (phóng to ít, vừa, nhiều)." },
            { en: "Stage: holds the slide. The mirror is below it.",
              vi: "Bàn kính: nơi đặt lam kính. Gương ở bên dưới." },
            { en: "Find each labelled part on a real microscope.",
              vi: "Hãy tìm từng bộ phận có ghi trên sơ đồ ở một chiếc kính thật." }
          ], ideas: [7] },

          { h: { en: "Looking at plant cells through a microscope", vi: "Quan sát tế bào thực vật qua kính hiển vi" } },
          { key: { en: "Make a slide of thin onion skin to see plant cells – and practise using equipment safely.",
                   vi: "Làm tiêu bản lớp màng mỏng của hành để xem tế bào thực vật – và luyện dùng dụng cụ an toàn." }, ideas: [8] },
          { pts: [
            { en: "You need: a microscope, slide, cover slip, piece of onion, forceps, small sharp knife, dropper pipette and water.",
              vi: "Cần: kính hiển vi, lam kính, lamen (cover slip), một miếng hành, kẹp (forceps), dao nhỏ sắc, ống nhỏ giọt và nước." },
            { en: "1. Cut a piece of onion about 1 cm square.",
              vi: "1. Cắt một miếng hành khoảng 1 cm vuông." },
            { en: "2. Put a small drop of water on the middle of a clean slide.",
              vi: "2. Nhỏ một giọt nước nhỏ vào giữa lam kính sạch." },
            { en: "3. Carefully peel the thin skin from the inner side of the onion; spread it flat in the water.",
              vi: "3. Cẩn thận bóc lớp màng mỏng ở mặt trong miếng hành; trải phẳng nó trong giọt nước." },
            { en: "4. Gently lower a cover slip on top, avoiding air bubbles – ==cover slips break very easily==.",
              vi: "4. Nhẹ nhàng hạ lamen lên, tránh bọt khí – ==lamen rất dễ vỡ==." }
          ], ideas: [8] },
          { pts: [
            { en: "5. Turn the smallest objective lens over the hole in the stage.",
              vi: "5. Xoay vật kính nhỏ nhất vào trên lỗ của bàn kính." },
            { en: "6. Put the slide on the stage, with the onion over the hole.",
              vi: "6. Đặt lam kính lên bàn kính, miếng hành nằm trên lỗ." },
            { en: "7. Looking down the eyepiece, slowly turn the knob to move the lens ==away from the slide== until the onion is sharp.",
              vi: "7. Nhìn qua thị kính, vặn ốc từ từ để vật kính ==ra xa lam kính== cho đến khi miếng hành rõ nét." },
            { en: "8. Draw some of the cells you see.",
              vi: "8. Vẽ lại một vài tế bào em thấy." }
          ], ideas: [9] },
          { q: [
            { en: "Suggest why the onion cells do not look green.", vi: "Thử giải thích vì sao tế bào vảy hành không có màu xanh." },
            { en: "What difficulties did you have in this practical, and how did you solve them?", vi: "Em gặp khó khăn gì trong bài thực hành này và đã giải quyết thế nào?" }
          ] }
        ]
      },

      // ======================= 1.2 Animal cells =======================
      "1.2": {
        defs: {
          "stain": { en: "to colour cells with a dye, such as methylene blue, so they are easier to see", vi: "làm cho tế bào có màu bằng thuốc nhuộm, như xanh methylen, để dễ nhìn hơn" }
        },
        blocks: [
          { h: { en: "Parts of an animal cell", vi: "Các bộ phận của tế bào động vật" } },
          { key: { en: "Animal cells have a cell membrane, cytoplasm, a nucleus and mitochondria – but ==no cell wall, no chloroplasts and no large sap vacuole==.",
                   vi: "Tế bào động vật có màng tế bào, tế bào chất, nhân và ti thể – nhưng ==không có thành tế bào, lục lạp và không bào lớn==." }, ideas: [1, 2] },
          { pts: [
            { en: "Every animal is made of cells – you are an animal, so your body is too.",
              vi: "Mọi động vật đều được cấu tạo từ tế bào – em là động vật nên cơ thể em cũng vậy." },
            { en: "Nobody knows exactly how many cells a person has; one estimate is about 100 trillion (100 000 000 000 000).",
              vi: "Không ai biết chính xác một người có bao nhiêu tế bào; một ước tính là khoảng 100 nghìn tỉ (100 000 000 000 000)." }
          ], ideas: [0] },
          { fig: { svg: figAnimalCell, photo: {"src": "img/s7/u1-13.webp", "w": 800, "h": 828, "by": "Fritzmann2002", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Human_Cheek_Cells_(Methylene_Blue_Stain).jpg", "labels": [{"en": "nucleus", "vi": "nhân", "at": [32, 46], "to": [24, 32]}, {"en": "cytoplasm", "vi": "tế bào chất", "at": [42, 49], "to": [62, 38]}, {"en": "cell membrane", "vi": "màng tế bào", "at": [21, 50], "to": [16, 64]}]}, caption: { en: "An animal cell", vi: "Một tế bào động vật" } } },
          { pts: [
            { en: "Compare it with the leaf cell: the same parts, but no cell wall, chloroplasts or large sap vacuole.",
              vi: "So sánh với tế bào lá: cùng các bộ phận đó, nhưng không có thành tế bào, lục lạp hay không bào lớn." },
            { en: "So, to tell a plant cell from an animal cell, ==look for those three parts==.",
              vi: "Vì vậy, để phân biệt tế bào thực vật với tế bào động vật, ==hãy tìm ba bộ phận đó==." }
          ], ideas: [1, 2] },

          { h: { en: "Looking at animal cells through a microscope", vi: "Quan sát tế bào động vật qua kính hiển vi" } },
          { key: { en: "Look at cells from your own cheek – animal cells – and practise using equipment safely.",
                   vi: "Quan sát tế bào lấy từ má của chính em – tế bào động vật – và luyện dùng dụng cụ an toàn." }, ideas: [3] },
          { pts: [
            { en: "You need: a microscope, slide, cover slip, cotton bud, some methylene blue and a dropper pipette.",
              vi: "Cần: kính hiển vi, lam kính, lamen, tăm bông (cotton bud), một ít xanh methylen (methylene blue) và ống nhỏ giọt." }
          ], ideas: [3] },
          { pts: [
            { en: "1. Very gently rub a cotton bud inside your cheek to pick up loose cells.",
              vi: "1. Quệt thật nhẹ tăm bông vào mặt trong má để lấy một số tế bào bong ra." },
            { en: "2. Wipe it across a clean slide. The cells are too small to see yet.",
              vi: "2. Quệt tăm bông lên một lam kính sạch. Lúc này tế bào còn quá nhỏ để thấy." },
            { en: "3. Add a drop of methylene blue: this dye will **stain** the cells blue, ==so they are easier to see==.",
              vi: "3. Nhỏ một giọt xanh methylen: thuốc này sẽ **nhuộm (stain)** tế bào thành màu xanh, ==để dễ nhìn hơn==." },
            { en: "4. Carefully lower a cover slip over the blue drop.",
              vi: "4. Cẩn thận hạ lamen lên giọt thuốc nhuộm." }
          ], ideas: [4] },
          { pts: [
            { en: "5. Turn the smallest objective lens over the stage.",
              vi: "5. Xoay vật kính nhỏ nhất vào trên bàn kính." },
            { en: "6. Put the slide on the stage, with the cells over the hole.",
              vi: "6. Đặt lam kính lên bàn kính, phần có tế bào nằm trên lỗ." },
            { en: "7. ==Watching from the side==, turn the knob until the lens is close to the slide.",
              vi: "7. ==Nhìn từ bên cạnh==, vặn ốc cho đến khi vật kính ở sát lam kính." }
          ], ideas: [5] },
          { pts: [
            { en: "8. Looking down the eyepiece, slowly raise the lens until the cells come into view.",
              vi: "8. Nhìn qua thị kính, từ từ nâng vật kính lên cho đến khi thấy tế bào." },
            { en: "9. Turn a larger lens into place to magnify them more.",
              vi: "9. Xoay một vật kính lớn hơn vào vị trí để phóng to tế bào hơn." },
            { en: "10. Draw one or two cells and label your drawing.",
              vi: "10. Vẽ một hoặc hai tế bào và ghi chú thích." }
          ], ideas: [6] },
          { pts: [
            { en: "Plant or animal cell? Look for a cell wall, chloroplasts and a large vacuole, and give your reasons.",
              vi: "Tế bào thực vật hay động vật? Tìm thành tế bào, lục lạp và không bào lớn, và nêu lí do." }
          ], ideas: [7] },
          { q: [
            { en: "The book shows three photos of cells seen through a microscope: long, narrow cells with thick outlines; pink brick-shaped cells with clear walls between them; and rounded blue cells, each with a dark dot. For each photo, decide whether the cells are plant or animal cells, and explain why.",
              vi: "Sách cho ba ảnh tế bào nhìn qua kính hiển vi: các tế bào dài, hẹp có đường viền dày; các tế bào màu hồng hình viên gạch với thành rõ giữa chúng; và các tế bào tròn màu xanh, mỗi tế bào có một chấm sẫm. Với mỗi ảnh, hãy quyết định đó là tế bào thực vật hay động vật, và giải thích." },
            { en: "Think about your plant cell model. What would you change to turn it into a model of an animal cell?",
              vi: "Nghĩ về mô hình tế bào thực vật em đã làm. Em sẽ thay đổi gì để biến nó thành mô hình tế bào động vật?" }
          ] },

          { h: { en: "Building up pictures of plant and animal cells", vi: "Ghép hình tế bào thực vật và động vật" } },
          { key: { en: "Build a plant cell from card shapes, then ==take pieces away to make an animal cell==.",
                   vi: "Ghép hình tế bào thực vật bằng các mảnh bìa, rồi ==bỏ bớt mảnh để thành tế bào động vật==." }, ideas: [8, 9] },
          { pts: [
            { en: "Work in a group of two or three, on a very large sheet of paper.",
              vi: "Làm theo nhóm 2–3 bạn, trên một tờ giấy rất lớn." },
            { en: "Card shapes: 15 ovals about 1 cm long (5 red, 10 green) and one grey circle about 1 cm across.",
              vi: "Mảnh bìa: 15 mảnh bầu dục dài khoảng 1 cm (5 đỏ, 10 xanh lá) và một mảnh tròn màu xám đường kính khoảng 1 cm." },
            { en: "Also: string or wool, wide tape, and glue or double-sided tape. You need not use everything.",
              vi: "Thêm: dây hoặc len, băng dính bản rộng, và keo hoặc băng dính hai mặt. Không cần dùng hết." }
          ], ideas: [8] },
          { pts: [
            { en: "Ask your teacher or classmates to check every piece is right and in the right place.",
              vi: "Nhờ thầy cô hoặc các bạn kiểm tra từng mảnh đã đúng và đúng chỗ chưa." },
            { en: "Then take away some pieces so the picture becomes an animal cell.",
              vi: "Sau đó bỏ bớt một số mảnh để hình trở thành tế bào động vật." },
            { en: "Compare with other groups: what is different? Would you change anything in yours?",
              vi: "So sánh với các nhóm khác: khác nhau ở đâu? Em có muốn sửa gì trong hình của mình không?" }
          ], ideas: [9] },
          { q: [
            { en: "Can you always tell whether a picture shows a plant cell or an animal cell? What is the most important feature to look for?",
              vi: "Em có luôn biết được một hình là tế bào thực vật hay động vật không? Đặc điểm quan trọng nhất cần tìm là gì?" }
          ] }
        ]
      },

      // ======================= 1.3 Specialised cells =======================
      "1.3": {
        skip: [8, 11],             // Activities 1.3.1 and 1.3.2: make a summary table, peer-assess it (class activities)
        defs: {
          "function": { en: "the job that a cell does, or the part it plays", vi: "công việc mà tế bào làm, hay vai trò của nó" },
          "specialised": { en: "having a structure that helps a cell do one particular function very well", vi: "có cấu tạo giúp tế bào làm thật tốt một chức năng riêng" },
          "adapted": { en: "suited to a job: a cell adapted to its function has a structure that helps it do that job", vi: "phù hợp với một công việc: tế bào thích nghi với chức năng có cấu tạo giúp nó làm việc đó" },
          "red blood cell": { en: "a small cell with no nucleus, full of haemoglobin, that carries oxygen around the body", vi: "tế bào nhỏ, không có nhân, chứa đầy hemoglobin, mang oxygen đi khắp cơ thể" },
          "capillary": { en: "the tiniest kind of blood vessel", vi: "loại mạch máu nhỏ nhất" },
          "pigment": { en: "a coloured substance", vi: "một chất có màu" },
          "haemoglobin": { en: "the red pigment in red blood cells that carries oxygen", vi: "sắc tố đỏ trong hồng cầu, mang oxygen" },
          "neurone": { en: "a nerve cell: it carries electrical signals from one part of the body to another", vi: "tế bào thần kinh: truyền tín hiệu điện từ phần này sang phần khác của cơ thể" },
          "axon": { en: "the very long strand of cytoplasm of a neurone; electrical signals travel fast along it", vi: "sợi tế bào chất rất dài của tế bào thần kinh; tín hiệu điện chạy rất nhanh dọc theo nó" },
          "dendrite": { en: "a short strand of cytoplasm of a neurone that picks up signals from nearby nerve cells", vi: "sợi tế bào chất ngắn của tế bào thần kinh, thu nhận tín hiệu từ các tế bào thần kinh ở gần" },
          "ciliated cell": { en: "a cell with cilia along one edge; ciliated cells line the tubes from the mouth to the lungs", vi: "tế bào có lông rung ở một cạnh; chúng lót các ống dẫn từ miệng xuống phổi" },
          "cilia": { en: "tiny hair-like threads along one edge of a ciliated cell; they can move", vi: "những sợi rất nhỏ như lông ở một cạnh tế bào có lông; chúng chuyển động được" },
          "mucus": { en: "a sticky substance that traps dust and bacteria from the air you breathe in", vi: "chất dính giữ lại bụi và vi khuẩn trong không khí em hít vào" },
          "root hair cell": { en: "a cell on the outside of a root, with a long, thin extension that absorbs water from the soil", vi: "tế bào ở mặt ngoài rễ, có phần kéo dài mảnh, hấp thụ nước từ đất" },
          "absorb": { en: "to soak up", vi: "thấm hút vào" },
          "palisade cell": { en: "a leaf cell with lots of chloroplasts; its function is to make food by photosynthesis", vi: "tế bào lá có rất nhiều lục lạp; chức năng của nó là tạo thức ăn bằng quang hợp" }
        },
        blocks: [
          { h: { en: "Some specialised animal cells", vi: "Một số tế bào động vật chuyên hoá" } },
          { key: { en: "Cells are **specialised**: each kind has a structure that is ==**adapted** to its function==.",
                   vi: "Tế bào được **chuyên hoá (specialised)**: mỗi loại có cấu tạo ==**thích nghi (adapted)** với chức năng của nó==." }, ideas: [1] },
          { pts: [
            { en: "Your body has many kinds of cell. Each kind has its own **function**: the job it does, or the part it plays.",
              vi: "Cơ thể em có nhiều loại tế bào. Mỗi loại có **chức năng (function)** riêng: công việc nó làm, hay vai trò của nó." },
            { en: "Three specialised human cells: red blood cells, neurones and ciliated cells.",
              vi: "Ba loại tế bào chuyên hoá ở người: hồng cầu, tế bào thần kinh và tế bào có lông." }
          ], ideas: [0, 1] },
          { pts: [
            { en: "**Red blood cells** carry oxygen to every part of the body.",
              vi: "**Hồng cầu (red blood cell)** đưa oxygen tới mọi phần của cơ thể." },
            { en: "Smaller than most body cells, they squeeze through a **capillary**, the tiniest blood vessel.",
              vi: "Nhỏ hơn hầu hết các tế bào khác, chúng lọt qua được **mao mạch (capillary)** – mạch máu nhỏ nhất." }
          ], ideas: [2] },
          { fig: { svg: figRbc, photo: {"src": "img/s7/p1-rbc.webp", "w": 640, "h": 480, "by": "Echinaceapallida", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Blood-rbcs.jpg", "labels": [{"en": "red blood cell", "vi": "hồng cầu", "at": [45, 42], "to": [40, 57]}, {"en": "thin centre, no nucleus", "vi": "giữa mỏng, không nhân", "at": [73, 39], "to": [74, 23]}]}, caption: { en: "Red blood cells", vi: "Hồng cầu" } } },
          { pts: [
            { en: "Their cytoplasm is full of **haemoglobin**, a red **pigment** (coloured substance) that carries oxygen.",
              vi: "Tế bào chất của chúng chứa đầy **hemoglobin (haemoglobin)**, một **sắc tố (pigment)** (chất màu) đỏ mang oxygen." },
            { en: "They have ==no nucleus, so there is more room for haemoglobin==.",
              vi: "Chúng ==không có nhân, nên có thêm chỗ chứa hemoglobin==." }
          ], ideas: [3] },
          { pts: [
            { en: "**Neurones** carry electrical signals from one part of the body to another, so the parts can communicate.",
              vi: "**Tế bào thần kinh (neurone)** truyền tín hiệu điện từ phần này sang phần khác của cơ thể, giúp các phần liên lạc với nhau." },
            { en: "For example, signals from the brain make muscles move.",
              vi: "Ví dụ, tín hiệu từ não làm cơ cử động." }
          ], ideas: [4] },
          { fig: { svg: figNeurone, photo: {"src": "img/s7/p1-neurone.webp", "w": 1000, "h": 564, "by": "Berkshire Community College Bioscience Image Library", "lic": "CC0", "page": "https://commons.wikimedia.org/wiki/File:Nervous_Tissue_Spinal_Cord_Motor_Neuron_(41850850342).jpg", "labels": [{"en": "cell body", "vi": "thân tế bào", "at": [43, 38], "to": [30, 22]}, {"en": "nucleus", "vi": "nhân", "at": [46, 43], "to": [64, 34]}, {"en": "axon", "vi": "sợi trục", "at": [15, 47], "to": [12, 62]}, {"en": "dendrite", "vi": "sợi nhánh", "at": [53, 15], "to": [68, 8]}, {"en": "dendrite", "vi": "sợi nhánh", "at": [55, 67], "to": [72, 76]}]}, caption: { en: "A neurone", vi: "Tế bào thần kinh" } } },
          { pts: [
            { en: "The **axon** is a very long strand of cytoplasm; signals travel along it very fast.",
              vi: "**Sợi trục (axon)** là một sợi tế bào chất rất dài; tín hiệu chạy dọc nó rất nhanh." },
            { en: "**Dendrites** are short strands of cytoplasm that pick up signals from nearby nerve cells.",
              vi: "**Sợi nhánh (dendrite)** là những sợi tế bào chất ngắn, thu nhận tín hiệu từ các tế bào thần kinh ở gần." }
          ], ideas: [5] },
          { pts: [
            { en: "**Ciliated cells** have **cilia** along one edge: tiny threads that can move, like hairs seen only under a microscope.",
              vi: "**Tế bào có lông (ciliated cell)** có **lông rung (cilia)** dọc một cạnh: những sợi rất nhỏ chuyển động được, như lông chỉ thấy dưới kính hiển vi." },
            { en: "They line the tubes from your mouth to your lungs.",
              vi: "Chúng lót các ống dẫn từ miệng xuống phổi." }
          ], ideas: [6] },
          { fig: { svg: figCiliated, photo: {"src": "img/s7/u1-23.webp", "w": 800, "h": 819, "by": "Louisa Howard, Charles Daghlian", "lic": "Public domain", "page": "https://commons.wikimedia.org/wiki/File:Bronchiolar_epithelium_1_-_SEM.jpg", "labels": [{"en": "cilia", "vi": "lông rung", "at": [42, 44], "to": [22, 30]}, {"en": "cell surface", "vi": "bề mặt tế bào", "at": [30, 75], "to": [24, 88]}]}, caption: { en: "A ciliated cell", vi: "Tế bào có lông" } } },
          { pts: [
            { en: "Other cells in that lining make sticky **mucus**, which traps dust and bacteria as you breathe in.",
              vi: "Các tế bào khác trong lớp lót đó tạo ra **chất nhầy (mucus)** dính, giữ lại bụi và vi khuẩn khi em hít vào." },
            { en: "The cilia sweep the mucus up to the back of your mouth and you swallow it – so the dirt never reaches your lungs.",
              vi: "Lông rung quét chất nhầy lên phía sau miệng rồi em nuốt nó – nên bụi bẩn không vào được phổi." }
          ], ideas: [7] },
          { q: [
            { en: "Name **two** things that red blood cells, neurones and ciliated cells all have.",
              vi: "Nêu **hai** điểm chung của hồng cầu, tế bào thần kinh và tế bào có lông." },
            { en: "How can you tell that all three are animal cells and not plant cells?",
              vi: "Làm sao biết cả ba đều là tế bào động vật chứ không phải tế bào thực vật?" }
          ] },

          { h: { en: "Some specialised plant cells", vi: "Một số tế bào thực vật chuyên hoá" } },
          { key: { en: "Plants have specialised cells too: root hair cells ==take in water== and palisade cells ==make food==.",
                   vi: "Thực vật cũng có tế bào chuyên hoá: tế bào lông hút ==lấy nước==, tế bào mô giậu ==tạo thức ăn==." }, ideas: [9, 10] },
          { pts: [
            { en: "**Root hair cells** grow on the outside of roots. They **absorb** (soak up) water from the soil.",
              vi: "**Tế bào lông hút (root hair cell)** nằm ở mặt ngoài rễ. Chúng **hấp thụ (absorb)** (thấm hút) nước từ đất." },
            { en: "A long, thin extension lets water pass easily from the soil into the cell.",
              vi: "Một phần kéo dài, mảnh giúp nước dễ dàng đi từ đất vào tế bào." }
          ], ideas: [9] },
          { fig: { svg: figRootHair, photo: {"src": "img/s7/p1-roothair.webp", "w": 1000, "h": 759, "by": "Krzysztof Ziarnek, Kenraiz", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Carduus_nutans_kz04.jpg", "labels": [{"en": "root hairs", "vi": "lông hút", "at": [66, 70], "to": [85, 72]}, {"en": "seed", "vi": "hạt", "at": [25, 27], "to": [18, 45]}]}, caption: { en: "A root hair cell", vi: "Tế bào lông hút" } } },
          { pts: [
            { en: "**Palisade cells** in leaves make food by photosynthesis.",
              vi: "**Tế bào mô giậu (palisade cell)** trong lá tạo thức ăn bằng quang hợp." },
            { en: "They have lots of chloroplasts full of chlorophyll, which absorbs energy from sunlight to make the food.",
              vi: "Chúng có rất nhiều lục lạp chứa diệp lục; diệp lục hấp thụ năng lượng ánh sáng mặt trời để tạo thức ăn." }
          ], ideas: [10] },
          { fig: { svg: figPalisade, photo: {"src": "img/s7/p1-palisade.webp", "w": 960, "h": 722, "by": "Berkshire Community College Bioscience Image Library", "lic": "CC0", "page": "https://commons.wikimedia.org/wiki/File:Angiosperm_Morphology_Adaxial_Epidermis_in_Ligustrum_(36845195186).jpg", "labels": [{"en": "upper epidermis", "vi": "biểu bì trên", "at": [55, 22], "to": [30, 5]}, {"en": "palisade cell", "vi": "tế bào mô giậu", "at": [62, 60], "to": [80, 66]}, {"en": "nucleus", "vi": "nhân", "at": [52, 48], "to": [68, 42]}, {"en": "chloroplasts", "vi": "lục lạp", "at": [25, 55], "to": [12, 46]}, {"en": "cell wall", "vi": "thành tế bào", "at": [47, 62], "to": [33, 84]}]}, caption: { en: "A palisade cell", vi: "Tế bào mô giậu" } } },
          { q: [
            { en: "Suggest why root hair cells have no chloroplasts.",
              vi: "Thử giải thích vì sao tế bào lông hút không có lục lạp." },
            { en: "On its way from the soil into the sap vacuole, water passes through several parts of the root hair cell. List them in order.",
              vi: "Trên đường từ đất vào không bào, nước đi qua một số bộ phận của tế bào lông hút. Hãy kể tên các bộ phận đó theo thứ tự." }
          ] }
        ]
      },

      // ======================= 1.4 Cells, tissues and organs =======================
      "1.4": {
        defs: {
          "organism": { en: "a living thing, such as an animal or a plant", vi: "một vật sống, như động vật hoặc thực vật" },
          "tissue": { en: "a group of similar cells that all work together to carry out one function", vi: "một nhóm tế bào giống nhau cùng phối hợp thực hiện một chức năng" },
          "onion epidermis": { en: "a plant tissue that covers the surface of the layers inside an onion", vi: "mô thực vật phủ bề mặt các lớp vảy bên trong củ hành" },
          "ciliated epithelium": { en: "an animal tissue made of ciliated cells side by side; it lines the tubes down to the lungs", vi: "mô động vật gồm các tế bào có lông xếp cạnh nhau; nó lót các ống dẫn xuống phổi" },
          "organ": { en: "a part of a plant or animal body made of several kinds of tissue, e.g. the heart or a leaf", vi: "một bộ phận của cơ thể thực vật hay động vật, gồm nhiều loại mô, ví dụ tim hoặc lá" },
          "upper epidermis": { en: "the top layer of tissue in a leaf", vi: "lớp mô trên cùng của lá" },
          "palisade layer": { en: "the layer of leaf tissue just under the upper epidermis", vi: "lớp mô của lá nằm ngay dưới biểu bì trên" },
          "spongy layer": { en: "the layer of leaf tissue under the palisade layer", vi: "lớp mô của lá nằm dưới lớp mô giậu" },
          "lower epidermis": { en: "the bottom layer of tissue in a leaf", vi: "lớp mô dưới cùng của lá" },
          "organ system": { en: "a set of organs that all work together to carry out the same function", vi: "một nhóm cơ quan cùng phối hợp thực hiện một chức năng" }
        },
        blocks: [
          { h: { en: "Tissues", vi: "Mô" } },
          { key: { en: "A **tissue** is ==a group of similar cells== that work together to carry out one function.",
                   vi: "**Mô (tissue)** là ==một nhóm tế bào giống nhau== cùng phối hợp thực hiện một chức năng." }, ideas: [1] },
          { pts: [
            { en: "Living things, such as animals and plants, are called **organisms**.",
              vi: "Các vật sống, như động vật và thực vật, được gọi là **sinh vật (organism)**." },
            { en: "They have many kinds of cell, mostly specialised for one activity. Cells of one kind are usually grouped together.",
              vi: "Chúng có nhiều loại tế bào, phần lớn chuyên hoá cho một hoạt động. Tế bào cùng loại thường xếp thành nhóm." }
          ], ideas: [0] },
          { pts: [
            { en: "**Onion epidermis**: a plant tissue covering the layers inside an onion.",
              vi: "**Biểu bì vảy hành (onion epidermis)**: mô thực vật phủ các lớp vảy bên trong củ hành." },
            { en: "Similar cells side by side, each with a cell wall and a nucleus – the thin layer you peeled for your slide in 1.1.",
              vi: "Các tế bào giống nhau xếp sát nhau, mỗi tế bào có thành và nhân – chính là lớp mỏng em bóc làm tiêu bản ở bài 1.1." }
          ], ideas: [2] },
          { fig: { svg: figOnion, photo: {"src": "img/s7/p1-onion.webp", "w": 635, "h": 768, "by": "Mccloughlin", "lic": "CC BY 4.0", "page": "https://commons.wikimedia.org/wiki/File:Onion_epidermis_high_power.jpg", "labels": [{"en": "nucleus", "vi": "nhân", "at": [52.5, 45.5], "to": [70, 36]}, {"en": "cell wall", "vi": "thành tế bào", "at": [43, 49], "to": [24, 58]}, {"en": "cytoplasm", "vi": "tế bào chất", "at": [40, 60], "to": [58, 70]}]}, caption: { en: "Onion epidermis", vi: "Biểu bì vảy hành" } } },
          { pts: [
            { en: "**Ciliated epithelium**: an animal tissue lining the tubes down to the lungs.",
              vi: "**Biểu mô có lông (ciliated epithelium)**: mô động vật lót các ống dẫn xuống phổi." },
            { en: "A row of ciliated cells whose cilia wave together, like grass in the wind.",
              vi: "Một hàng tế bào có lông, các lông rung cùng vẫy, như cỏ lay trong gió." }
          ], ideas: [3] },
          { fig: { svg: figEpithelium, photo: {"src": "img/s7/p1-epith.webp", "w": 880, "h": 587, "by": "Berkshire Community College Bioscience Image Library", "lic": "CC0", "page": "https://commons.wikimedia.org/wiki/File:Epithelial_Tissues_Pseudostratified_Columnar_Epithelium_(26915091897).jpg", "labels": [{"en": "cilia", "vi": "lông rung", "at": [62, 59], "to": [78, 44]}, {"en": "ciliated cell", "vi": "tế bào có lông", "at": [55, 66], "to": [82, 66]}, {"en": "nucleus", "vi": "nhân", "at": [44, 73], "to": [30, 92]}]}, caption: { en: "Ciliated epithelium", vi: "Biểu mô có lông" } } },
          { q: [
            { en: "What is the function of ciliated epithelium? (Hint: think about what a ciliated cell does.)",
              vi: "Biểu mô có lông có chức năng gì? (Gợi ý: nghĩ về việc một tế bào có lông làm.)" },
            { en: "The word 'tissue' has an everyday meaning and a different scientific meaning. Write two sentences: one using 'tissue' in its everyday sense and one using its scientific sense.",
              vi: "Từ “tissue” có một nghĩa đời thường và một nghĩa khoa học khác. Hãy viết hai câu: một câu dùng từ này theo nghĩa đời thường, một câu theo nghĩa khoa học." }
          ] },

          { h: { en: "Organs and organ systems", vi: "Cơ quan và hệ cơ quan" } },
          { key: { en: "From smallest to largest: ==cell → tissue → organ → organ system → organism==.",
                   vi: "Từ nhỏ đến lớn: ==tế bào → mô → cơ quan → hệ cơ quan → sinh vật==." }, ideas: [8] },
          { pts: [
            { en: "Plant and animal bodies have many different parts called **organs**.",
              vi: "Cơ thể thực vật và động vật có nhiều bộ phận khác nhau gọi là **cơ quan (organ)**." },
            { en: "Yours include your brain, heart and muscles; a plant's include its leaves, roots and flowers.",
              vi: "Cơ quan của em gồm não, tim và cơ; cơ quan của cây gồm lá, rễ và hoa." }
          ], ideas: [4] },
          { pts: [
            { en: "Each organ is made of several kinds of tissue working together.",
              vi: "Mỗi cơ quan gồm nhiều loại mô cùng phối hợp hoạt động." },
            { en: "The brain has neurones and other kinds of cell; a root has root hair cells and other kinds too.",
              vi: "Não có tế bào thần kinh và nhiều loại tế bào khác; rễ có tế bào lông hút và cả những loại khác." }
          ], ideas: [5] },
          { pts: [
            { en: "A leaf is a plant organ. Cut open, it shows four tissue layers, from top to bottom:",
              vi: "Lá là một cơ quan của cây. Cắt ngang, lá có bốn lớp mô, từ trên xuống:" },
            { en: "**upper epidermis**, **palisade layer**, **spongy layer**, **lower epidermis**.",
              vi: "**biểu bì trên (upper epidermis)**, **lớp mô giậu (palisade layer)**, **lớp mô xốp (spongy layer)**, **biểu bì dưới (lower epidermis)**." }
          ], ideas: [6] },
          { fig: { svg: figLeaf, wide: true, photo: {"src": "img/s7/p1-leaf.webp", "w": 992, "h": 704, "by": "Berkshire Community College Bioscience Image Library", "lic": "CC0", "page": "https://commons.wikimedia.org/wiki/File:Angiosperm_Morphology_The_Mesophytic_Dicotyledonous_Leaf_of_Ligustrum_(36845190976).jpg", "labels": [{"en": "upper epidermis", "vi": "biểu bì trên", "at": [40, 17], "to": [30, 4.5]}, {"en": "palisade layer", "vi": "lớp mô giậu", "at": [32, 28], "to": [72, 7]}, {"en": "spongy layer", "vi": "lớp mô xốp", "at": [45, 72], "to": [54, 60]}, {"en": "air space", "vi": "khoảng trống chứa khí", "at": [30, 55], "to": [17, 50]}, {"en": "vein", "vi": "gân lá", "at": [82, 60], "to": [88, 44]}, {"en": "lower epidermis", "vi": "biểu bì dưới", "at": [15, 83], "to": [14, 94]}]}, caption: { en: "Part of a leaf, cut open: one organ made of several tissues", vi: "Một phần chiếc lá cắt ngang: một cơ quan gồm nhiều mô" } } },
          { pts: [
            { en: "Organs work together too. An **organ system** is ==a set of organs that carry out the same function==.",
              vi: "Các cơ quan cũng làm việc cùng nhau. **Hệ cơ quan (organ system)** là ==một nhóm cơ quan cùng thực hiện một chức năng==." },
            { en: "Human examples: the digestive, circulatory, respiratory and skeletal systems.",
              vi: "Ví dụ ở người: hệ tiêu hoá, hệ tuần hoàn, hệ hô hấp và hệ xương." },
            { en: "Research the organs of one system and what each does; present a talk or a large labelled drawing.",
              vi: "Tìm hiểu các cơ quan của một hệ và việc của từng cơ quan; trình bày bằng bài nói hoặc một hình vẽ lớn có chú thích." },
            { en: "An organism may contain many organ systems, organs and tissues.",
              vi: "Một sinh vật có thể gồm nhiều hệ cơ quan, cơ quan và mô." }
          ], ideas: [7, 8] },
          { q: [
            { en: "Complete each sentence with one of these words: organism, tissue, organ, organ system. (a) A group of similar cells is a … (b) An … is a structure made of many different tissues. (c) An … is a group of organs that carry out a particular function. (d) An … is a living thing; it may contain many organ systems, organs and tissues.",
              vi: "Hoàn thành mỗi câu bằng một trong các từ: organism, tissue, organ, organ system. (a) Một nhóm tế bào giống nhau là một … (b) Một … là cấu trúc gồm nhiều mô khác nhau. (c) Một … là nhóm cơ quan cùng thực hiện một chức năng. (d) Một … là một vật sống; nó có thể gồm nhiều hệ cơ quan, cơ quan và mô." }
          ] },

          { h: { en: "Project: Cells discovery timeline", vi: "Dự án: Dòng thời gian khám phá tế bào" } },
          { key: { en: "Science never stands still: ==each discovery raises new questions== for other scientists.",
                   vi: "Khoa học không đứng yên: ==mỗi phát hiện gợi ra câu hỏi mới== cho các nhà khoa học khác." }, ideas: [9] },
          { pts: [
            { en: "In groups, make a timeline of how scientists slowly found out that all living things are made of cells.",
              vi: "Theo nhóm, làm một dòng thời gian cho thấy các nhà khoa học dần phát hiện ra mọi vật sống đều gồm tế bào." },
            { en: "Each group researches a different step, makes an illustrated account and explains how earlier work made it possible.",
              vi: "Mỗi nhóm tìm hiểu một mốc khác nhau, làm bài kể có minh hoạ và giải thích công trình trước đó đã giúp mốc ấy xảy ra thế nào." }
          ], ideas: [9] },
          { pts: [
            { en: "1625: Galileo Galilei builds the first microscope.",
              vi: "1625: Galileo Galilei chế tạo chiếc kính hiển vi đầu tiên." },
            { en: "1665: Robert Hooke looks at cork (from tree bark) under a microscope and names its tiny compartments ==cells==.",
              vi: "1665: Robert Hooke soi miếng bần (từ vỏ cây) qua kính hiển vi và gọi những ngăn nhỏ của nó là ==tế bào (cells)==." },
            { en: "1670: Anton van Leeuwenhoek makes a better microscope and sees living cells in a drop of pond water.",
              vi: "1670: Anton van Leeuwenhoek làm ra kính hiển vi tốt hơn và nhìn thấy tế bào sống trong một giọt nước ao." }
          ], ideas: [10] },
          { pts: [
            { en: "1833: Robert Brown discovers the nucleus in plant cells.",
              vi: "1833: Robert Brown phát hiện nhân trong tế bào thực vật." },
            { en: "1838: Matthias Schleiden suggests all plant tissues are made of cells; Theodor Schwann suggests the same for animals.",
              vi: "1838: Matthias Schleiden đề xuất mọi mô thực vật đều gồm tế bào; Theodor Schwann đề xuất điều đó cũng đúng với động vật." },
            { en: "1845: Carl Heinrich Braun suggests that cells are the basic unit of all life.",
              vi: "1845: Carl Heinrich Braun đề xuất tế bào là đơn vị cơ bản của mọi sự sống." },
            { en: "1855: Rudolf Virchow states that ==cells only come from other cells==.",
              vi: "1855: Rudolf Virchow khẳng định ==tế bào chỉ sinh ra từ tế bào khác==." }
          ], ideas: [11] }
        ]
      }
    }
  });
})();

// 🔭 Going further — "Did you know?" cards (one per point of each section's `extend`; BOOKPAGE_GUIDE.md)
(function (pg) {
  const s = pg.sections;
  s["1.1"].extend = [
    { src: 0, icon: "🧅", tag: { en: "Plants", vi: "Thực vật" },
      q: { en: "Why are onion cells not green?", vi: "Vì sao tế bào hành không có màu xanh?" },
      a: { en: "Onion scales grow inside the bulb, in the dark. No light means no **chloroplasts** – so no green, unlike leaf cells.",
           vi: "Vảy hành nằm trong củ, không có ánh sáng nên không có lục lạp – vì vậy không xanh như tế bào lá." } },
    { src: 1, icon: "🔬", tag: { en: "Maths", vi: "Toán" },
      q: { en: "How many times bigger does a microscope make a cell?", vi: "Kính hiển vi phóng to tế bào bao nhiêu lần?" },
      a: { en: "Multiply the two lenses: ==eyepiece × objective==. A 10× eyepiece with a 40× objective makes the image 400 times bigger.",
           vi: "Nhân độ phóng đại hai thấu kính: thị kính × vật kính. Thị kính 10× và vật kính 40× cho ảnh lớn gấp 400 lần." } },
    { src: 2, icon: "🧸", tag: { en: "Models", vi: "Mô hình" },
      q: { en: "Is a cell model a perfect copy of a cell?", vi: "Mô hình tế bào có giống hệt tế bào thật không?" },
      a: { en: "No – every model has **limitations**: it is thousands of times bigger, made of other materials, and its parts do not really work.",
           vi: "Không – mô hình nào cũng có hạn chế: to hơn hàng nghìn lần, làm bằng vật liệu khác, các bộ phận không thật sự hoạt động." } },
    { src: 3, icon: "📏", tag: { en: "Size", vi: "Kích thước" },
      q: { en: "How many plant cells fit in one millimetre?", vi: "Bao nhiêu tế bào thực vật xếp vừa 1 mm?" },
      a: { en: "Most plant cells are only 0.01–0.1 mm long, so ==10 to 100 cells== in a row make just 1 mm.",
           vi: "Phần lớn tế bào thực vật chỉ dài 0,01–0,1 mm, nên 10 đến 100 tế bào xếp liền nhau mới dài 1 mm." } },
    { src: 4, icon: "☀️", tag: { en: "Plants", vi: "Thực vật" },
      q: { en: "Do plants make food and also breathe out CO₂?", vi: "Cây vừa tạo thức ăn vừa thải CO₂ ư?" },
      a: { en: "Yes! Photosynthesis (only with light, in chloroplasts): CO₂ + water → sugar + oxygen. Respiration (in every living cell, day and night): uses oxygen to release energy, gives out CO₂.",
           vi: "Đúng! Quang hợp (cần ánh sáng, ở lục lạp): CO₂ + nước → đường + oxygen. Hô hấp (mọi tế bào sống, cả ngày lẫn đêm): dùng oxygen giải phóng năng lượng, thải CO₂." } }
  ];
  s["1.2"].extend = [
    { src: 0, icon: "🫧", tag: { en: "Shape", vi: "Hình dạng" },
      q: { en: "Why are animal cells such odd shapes?", vi: "Vì sao tế bào động vật có hình dạng lạ?" },
      a: { en: "They have no stiff **cell wall**, so their shape is irregular and can change more easily than a plant cell's.",
           vi: "Chúng không có thành tế bào cứng, nên hình dạng không đều và dễ thay đổi hơn tế bào thực vật." } },
    { src: 1, icon: "🔵", tag: { en: "Lab tip", vi: "Mẹo thí nghiệm" },
      q: { en: "Why stain cells blue?", vi: "Vì sao nhuộm tế bào màu xanh?" },
      a: { en: "Methylene blue colours the ==nucleus darkly==, so it stands out clearly from the cytoplasm around it.",
           vi: "Xanh methylen bắt màu đậm ở nhân, nên nhân hiện rõ hơn hẳn tế bào chất xung quanh." } },
    { src: 2, icon: "🦷", tag: { en: "Your body", vi: "Cơ thể em" },
      q: { en: "Does scraping your cheek hurt the cells?", vi: "Quệt má lấy tế bào có hại không?" },
      a: { en: "No – the cells lining your cheek ==rub off and are replaced all the time==, so a gentle cotton bud does no harm.",
           vi: "Không – lớp tế bào lót trong má luôn bong ra và được thay mới, nên quệt nhẹ tăm bông không gây hại." } },
    { src: 3, icon: "👀", tag: { en: "Lab tip", vi: "Mẹo thí nghiệm" },
      q: { en: "Why watch from the side when lowering the lens?", vi: "Vì sao nhìn từ bên cạnh khi hạ vật kính?" },
      a: { en: "So the objective lens ==never touches and cracks== the slide or the cover slip.",
           vi: "Để vật kính không chạm và làm vỡ lam kính hay lamen." } },
    { src: 4, icon: "🦠", tag: { en: "Microbes", vi: "Vi sinh vật" },
      q: { en: "Is there a cell with no nucleus at all?", vi: "Có tế bào nào không có nhân không?" },
      a: { en: "A bacterium! It has a wall, a membrane and cytoplasm, but its genetic material lies loose in the cytoplasm. In plant and animal cells it is inside the **nucleus**, carrying the cell's instructions.",
           vi: "Vi khuẩn! Nó có thành, màng và tế bào chất, nhưng vật chất di truyền nằm tự do trong tế bào chất. Ở tế bào động, thực vật, nó nằm trong nhân, mang chỉ dẫn điều khiển tế bào." } }
  ];
  s["1.3"].extend = [
    { src: 0, icon: "🌑", tag: { en: "Plants", vi: "Thực vật" },
      q: { en: "Why do root hair cells skip chloroplasts?", vi: "Vì sao tế bào lông hút không có lục lạp?" },
      a: { en: "Roots live in dark soil – there is no light for photosynthesis, so chloroplasts would be no use there.",
           vi: "Rễ nằm trong đất tối, không có ánh sáng để quang hợp, nên lục lạp chẳng có ích gì." } },
    { src: 1, icon: "🍩", tag: { en: "Shape", vi: "Hình dạng" },
      q: { en: "Why is a red blood cell shaped like a squashed doughnut?", vi: "Vì sao hồng cầu lõm hai mặt như bánh vòng bẹp?" },
      a: { en: "The dip on both sides gives it ==more surface area==, so it takes in and gives out oxygen faster.",
           vi: "Lõm hai mặt làm tăng diện tích bề mặt, nên nhận và nhả oxygen nhanh hơn." } },
    { src: 2, icon: "🦶", tag: { en: "Record", vi: "Kỉ lục" },
      q: { en: "How long is your longest cell?", vi: "Tế bào dài nhất của em dài bao nhiêu?" },
      a: { en: "The longest **axon** runs from your spinal cord down to your toes – about ==1 metre== long!",
           vi: "Sợi trục dài nhất chạy từ tuỷ sống xuống ngón chân – dài khoảng 1 mét!" } },
    { src: 3, icon: "🚭", tag: { en: "Health", vi: "Sức khoẻ" },
      q: { en: "Why do smokers cough so much?", vi: "Vì sao người hút thuốc hay ho?" },
      a: { en: "Smoke stops the **cilia** working well, so **mucus** builds up in the airways – and the body coughs to clear it.",
           vi: "Khói thuốc làm lông rung kém hoạt động, chất nhầy đọng lại trong đường thở – nên cơ thể phải ho để tống ra." } },
    { src: 4, icon: "🌱", tag: { en: "Plants", vi: "Thực vật" },
      q: { en: "Do root hairs drink only water?", vi: "Lông hút chỉ hút nước thôi sao?" },
      a: { en: "They also take in dissolved mineral salts. The long thin extension gives a big ==surface area== touching the soil, so they absorb more.",
           vi: "Chúng hút cả muối khoáng hoà tan. Phần kéo dài, mảnh làm tăng diện tích bề mặt tiếp xúc với đất, nên hút được nhiều hơn." } },
    { src: 5, icon: "🥚", tag: { en: "New life", vi: "Sự sống mới" },
      q: { en: "Which specialised cells start a new life?", vi: "Tế bào chuyên hoá nào tạo nên sự sống mới?" },
      a: { en: "Sperm and egg cells carry genetic information from parents. A sperm has a tail to swim; an egg is big with food stored in its cytoplasm. When they join, it is called ==fertilisation==.",
           vi: "Tinh trùng và trứng mang thông tin di truyền từ bố mẹ. Tinh trùng có đuôi để bơi; trứng lớn, dự trữ thức ăn trong tế bào chất. Khi kết hợp gọi là thụ tinh." } }
  ];
  s["1.4"].extend = [
    { src: 0, icon: "🧠", tag: { en: "Your body", vi: "Cơ thể em" },
      q: { en: "Which system are your neurones part of?", vi: "Tế bào thần kinh thuộc hệ cơ quan nào?" },
      a: { en: "The ==nervous system==: brain, spinal cord and nerves. It controls and coordinates everything your body does.",
           vi: "Hệ thần kinh: não, tuỷ sống và các dây thần kinh. Nó điều khiển và phối hợp mọi hoạt động của cơ thể." } },
    { src: 1, icon: "🧍", tag: { en: "Your body", vi: "Cơ thể em" },
      q: { en: "How many organ systems does your body have?", vi: "Cơ thể em có bao nhiêu hệ cơ quan?" },
      a: { en: "Usually about ==11==, including the excretory, muscular, nervous and reproductive systems.",
           vi: "Thường khoảng 11, ví dụ hệ bài tiết, hệ cơ, hệ thần kinh, hệ sinh dục." } },
    { src: 2, icon: "🍾", tag: { en: "History", vi: "Lịch sử" },
      q: { en: "Why did Hooke's first 'cells' look empty?", vi: "Vì sao những 'tế bào' đầu tiên Hooke thấy lại trống rỗng?" },
      a: { en: "The cork cells were dead – ==only their cell walls were left==, like empty rooms.",
           vi: "Tế bào bần đã chết – chỉ còn lại thành tế bào, như những căn phòng trống." } },
    { src: 3, icon: "🥬", tag: { en: "Plants", vi: "Thực vật" },
      q: { en: "Do a plant's organs work alone?", vi: "Các cơ quan của cây làm việc riêng lẻ ư?" },
      a: { en: "No – roots, stem and leaves ==work together== to carry water from the soil to the leaves, as when water spinach takes up water and stays fresh and green.",
           vi: "Không – rễ, thân và lá cùng đưa nước từ đất lên lá, như cây rau muống hút nước rồi xanh tốt." } },
    { src: 4, icon: "📚", tag: { en: "Skills", vi: "Kĩ năng" },
      q: { en: "Can you do science by reading other people's results?", vi: "Đọc kết quả của người khác có phải làm khoa học không?" },
      a: { en: "Yes – that is a ==secondary source== (books, websites, articles). Your own measurements are a primary source. The scientists in the timeline read earlier results and built on them.",
           vi: "Có – đó là nguồn thứ cấp (sách, trang web, bài báo). Số liệu em tự đo là nguồn sơ cấp. Các nhà khoa học trong dòng thời gian đã đọc kết quả của người trước rồi nghiên cứu tiếp." } }
  ];
})((window.GAME_PAGE || []).find(function (p) { return p.book === "s7" && p.unit === 1; }));

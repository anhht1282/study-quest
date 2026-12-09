// 📖 Book pages — Unit 7 Microorganisms in the environment (Science 7). Format: BOOKPAGE_GUIDE.md
// Our own wording of Learner's Book pages 227–250; diagrams drawn for this game after the book's diagrams and photos.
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
  // a plain label (no leader line)
  function txt(x, y, en, vi, anchor, extra) {
    return "<text x=\"" + x + "\" y=\"" + y + "\" text-anchor=\"" + (anchor || "middle") + "\" fill=\"currentColor\"" + (extra || "") + " data-vi=\"" + vi + "\">" + en + "</text>";
  }
  function el(cx, cy, rx, ry, fill, extra) {
    return "<ellipse cx=\"" + cx + "\" cy=\"" + cy + "\" rx=\"" + rx + "\" ry=\"" + ry + "\" fill=\"" + fill + "\" " + INK + " stroke-width=\"0.6\"" + (extra || "") + "/>";
  }
  function head(x2, y2, a) {
    var L = 6, w = 3, bx = x2 - L * Math.cos(a), by = y2 - L * Math.sin(a);
    var p = [x2, y2, bx + w * Math.sin(a), by - w * Math.cos(a), bx - w * Math.sin(a), by + w * Math.cos(a)].map(function (n) { return (+n).toFixed(1); });
    return { bx: bx.toFixed(1), by: by.toFixed(1), poly: "<polygon points=\"" + p.join(" ") + "\" fill=\"currentColor\"/>" };
  }
  // a straight arrow (x1,y1) → (x2,y2)
  function arrow(x1, y1, x2, y2) {
    var h = head(x2, y2, Math.atan2(y2 - y1, x2 - x1));
    return "<line x1=\"" + x1 + "\" y1=\"" + y1 + "\" x2=\"" + h.bx + "\" y2=\"" + h.by + "\" " + INK + " stroke-width=\"1\"/>" + h.poly;
  }
  // a curved arrow through the control point (cx,cy)
  function arrowQ(x1, y1, cx, cy, x2, y2) {
    var h = head(x2, y2, Math.atan2(y2 - cy, x2 - cx));
    return "<path d=\"M" + x1 + " " + y1 + " Q" + cx + " " + cy + " " + h.bx + " " + h.by + "\" fill=\"none\" " + INK + " stroke-width=\"1\"/>" + h.poly;
  }
  // a labelled box centred on (cx,cy); lines = [[en, vi], …]
  function box(cx, cy, w, lines, fill) {
    var hgt = 6 + lines.length * 11, s = "<rect x=\"" + (cx - w / 2) + "\" y=\"" + (cy - hgt / 2) + "\" width=\"" + w + "\" height=\"" + hgt + "\" rx=\"3\" fill=\"" + (fill || "#f2f2f2") + "\" " + INK + " stroke-width=\"0.7\"/>";
    lines.forEach(function (l, i) { s += txt(cx, cy - hgt / 2 + 12 + i * 11, l[0], l[1]); });
    return s;
  }
  var CYTO = "#dbeaf7", WALL = "#e0a96d", GREEN = "#5cb85c", NUC = "#7b5cb0", AGAR = "#f3e3a6", SOIL = "#f1e3cf";
  var PROD = "#d9f0c8", HERB = "#fff1c2", CARN = "#f8d0c8";

  // ---------- 7.1 ----------
  var figBacteria = (function () {
    var rods = "";
    for (var i = 0; i < 40; i++) rods += "<rect x=\"" + (22 + i * 8) + "\" y=\"86\" width=\"6\" height=\"3\" rx=\"1.5\" fill=\"#7fa7c9\"/>";
    return svg("0 0 360 130",
      "<rect x=\"10\" y=\"8\" width=\"90\" height=\"55\" rx=\"6\" fill=\"" + CYTO + "\" stroke=\"" + WALL + "\" stroke-width=\"3\"/>" +
      el(150, 36, 38, 26, CYTO) +
      "<rect x=\"226\" y=\"34\" width=\"8\" height=\"3\" rx=\"1.5\" fill=\"#7fa7c9\" " + INK + " stroke-width=\"0.3\"/>" +
      txt(55, 76, "plant cell", "tế bào thực vật") + txt(150, 76, "animal cell", "tế bào động vật") +
      lab(234, 35, 255, 22, "one bacterium (one cell)", "một vi khuẩn (một tế bào)") +
      rods +
      "<line x1=\"20\" y1=\"95\" x2=\"340\" y2=\"95\" " + INK + " stroke-width=\"0.8\"/>" +
      "<line x1=\"20\" y1=\"90\" x2=\"20\" y2=\"100\" " + INK + " stroke-width=\"1.2\"/><line x1=\"340\" y1=\"90\" x2=\"340\" y2=\"100\" " + INK + " stroke-width=\"1.2\"/>" +
      txt(180, 110, "1 mm on a ruler", "1 mm trên thước kẻ") +
      txt(180, 124, "about 1000 bacteria fit end to end", "khoảng 1000 vi khuẩn xếp nối đuôi nhau"));
  })();

  var figMushroom = svg("0 0 340 150",
    "<rect x=\"0\" y=\"70\" width=\"340\" height=\"80\" fill=\"" + SOIL + "\"/>" +
    "<line x1=\"0\" y1=\"70\" x2=\"340\" y2=\"70\" " + INK + " stroke-width=\"0.8\"/>" +
    "<rect x=\"55\" y=\"40\" width=\"10\" height=\"30\" fill=\"#f4ead8\" " + INK + " stroke-width=\"0.7\"/>" +
    "<path d=\"M28 42 Q60 4 92 42 Z\" fill=\"#d9b38c\" " + INK + " stroke-width=\"0.8\"/>" +
    "<g fill=\"none\" " + INK + " stroke-width=\"0.6\">" +
    "<path d=\"M60 70 Q40 85 20 82 T5 110\"/><path d=\"M60 70 Q70 95 50 110 T40 140\"/><path d=\"M60 70 Q90 85 110 80 T150 100\"/>" +
    "<path d=\"M60 70 Q85 110 120 120 T160 135\"/><path d=\"M60 70 Q30 110 15 135\"/><path d=\"M100 82 Q110 100 95 125\"/></g>" +
    lab(85, 30, 140, 20, "mushroom: only a small part of the fungus", "nấm mũ: chỉ là một phần nhỏ của cơ thể nấm") +
    lab(340, 70, 330, 58, "ground", "mặt đất", "end") +
    lab(140, 98, 175, 100, "a tangle of very thin threads", "đám sợi rất mảnh rối vào nhau") +
    txt(178, 114, "(most of the fungus, hard to see)", "(phần lớn cơ thể nấm, khó nhìn thấy)", "start"));

  var figYeast = (function () {
    var s = "";
    [[40, 40], [64, 34], [88, 44], [52, 62], [76, 66], [100, 70], [30, 82], [60, 88]].forEach(function (c) {
      s += "<circle cx=\"" + c[0] + "\" cy=\"" + c[1] + "\" r=\"12\" fill=\"#bfe3a0\" " + INK + " stroke-width=\"0.7\"/>";
    });
    s += "<circle cx=\"108\" cy=\"34\" r=\"5\" fill=\"#bfe3a0\" " + INK + " stroke-width=\"0.7\"/>";
    s += "<circle cx=\"118\" cy=\"80\" r=\"6\" fill=\"#bfe3a0\" " + INK + " stroke-width=\"0.7\"/>";
    return svg("0 0 300 110", s +
      lab(100, 50, 150, 52, "yeast cell", "tế bào nấm men") +
      lab(112, 32, 150, 24, "bud: a new cell growing out", "chồi: một tế bào mới đang mọc ra") +
      lab(123, 80, 150, 84, "budding = how yeast reproduces", "nảy chồi = cách nấm men sinh sản"));
  })();

  var figPetri = svg("0 0 360 120",
    "<path d=\"M20 45 L20 70 A80 22 0 0 0 180 70 L180 45\" fill=\"#e8e8e8\" " + INK + " stroke-width=\"0.8\"/>" +
    el(100, 45, 80, 22, "#eeeeee", " stroke-width=\"0.8\"") +
    el(100, 48, 72, 18, AGAR) +
    lab(30, 72, 40, 96, "Petri dish", "đĩa Petri", "below") +
    lab(140, 50, 200, 30, "agar jelly (with nutrients)", "thạch agar (có chất dinh dưỡng)") +
    txt(205, 70, "dish and jelly are sterile:", "đĩa và thạch đều vô trùng:", "start") +
    txt(205, 83, "no living thing left on them", "không còn sinh vật sống nào", "start"));

  var figTape = svg("0 0 300 90",
    el(90, 45, 75, 22, "#eeeeee", " stroke-width=\"0.8\"") +
    el(90, 47, 68, 18, AGAR) +
    "<rect x=\"152\" y=\"32\" width=\"18\" height=\"30\" fill=\"#fff6c2\" " + INK + " stroke-width=\"0.6\"/>" +
    lab(170, 47, 195, 47, "sticky tape holds the lid on", "băng dính giữ chặt nắp") +
    lab(60, 25, 50, 10, "lid", "nắp", "end"));

  var figColonies = (function () {
    var s = "<circle cx=\"70\" cy=\"70\" r=\"60\" fill=\"" + AGAR + "\" " + INK + " stroke-width=\"1\"/>";
    [[45, 45, 7], [90, 40, 5], [60, 95, 6], [100, 85, 4], [35, 75, 3], [75, 60, 4]].forEach(function (c) {
      s += "<circle cx=\"" + c[0] + "\" cy=\"" + c[1] + "\" r=\"" + c[2] + "\" fill=\"#fbfbf4\" " + INK + " stroke-width=\"0.6\"/>";
    });
    [[95, 62, 11], [50, 70, 8]].forEach(function (c) {
      var p = [];
      for (var k = 0; k < 24; k++) {
        var a = k * Math.PI / 12, r = c[2] * (k % 2 ? 0.7 : 1);
        p.push((c[0] + r * Math.cos(a)).toFixed(1) + "," + (c[1] + r * Math.sin(a)).toFixed(1));
      }
      s += "<polygon points=\"" + p.join(" ") + "\" fill=\"#d8d2c4\" " + INK + " stroke-width=\"0.5\"/>";
    });
    return svg("0 0 330 140", s +
      lab(97, 40, 140, 30, "colony of bacteria: smooth edge", "khuẩn lạc vi khuẩn: mép nhẵn") +
      lab(106, 62, 140, 70, "colony of fungus: furry or rough edge", "khuẩn lạc nấm: xù lông hoặc mép xù xì") +
      txt(143, 110, "each colony began as ONE microorganism", "mỗi khuẩn lạc bắt đầu từ MỘT vi sinh vật", "start"));
  })();

  var figPond = (function () {
    var s = "";
    for (var i = 0; i < 8; i++) {
      s += "<rect x=\"" + (10 + i * 22) + "\" y=\"20\" width=\"22\" height=\"12\" fill=\"#d8f0c8\" " + INK + " stroke-width=\"0.6\"/>";
      s += "<circle cx=\"" + (16 + i * 22) + "\" cy=\"26\" r=\"2.2\" fill=\"" + GREEN + "\"/><circle cx=\"" + (25 + i * 22) + "\" cy=\"26\" r=\"2.2\" fill=\"" + GREEN + "\"/>";
    }
    for (var k = 0; k < 18; k++) {
      var a = k * Math.PI / 9, x = 80 + 34 * Math.cos(a), y = 92 + 18 * Math.sin(a);
      s += "<line x1=\"" + x.toFixed(1) + "\" y1=\"" + y.toFixed(1) + "\" x2=\"" + (80 + 40 * Math.cos(a)).toFixed(1) + "\" y2=\"" + (92 + 22 * Math.sin(a)).toFixed(1) + "\" " + INK + " stroke-width=\"0.6\"/>";
    }
    s += el(80, 92, 34, 18, CYTO) + el(88, 92, 7, 5, NUC);
    return svg("0 0 360 130", s +
      lab(186, 26, 200, 18, "alga: plant-like, cells joined in a chain", "tảo: giống thực vật, tế bào nối thành chuỗi") +
      lab(103, 28, 120, 46, "chloroplast", "lục lạp") +
      lab(114, 88, 200, 80, "protozoan: animal-like, one cell", "động vật nguyên sinh: giống động vật, một tế bào") +
      lab(92, 95, 200, 104, "nucleus", "nhân"));
  })();

  // ---------- 7.2 ----------
  var figArun = svg("0 0 380 115",
    "<circle cx=\"35\" cy=\"50\" r=\"22\" fill=\"#ffd54f\" " + INK + " stroke-width=\"0.8\"/>" +
    arrow(64, 50, 104, 50) +
    "<g " + INK + " stroke-width=\"1.2\" fill=\"none\"><path d=\"M130 92 L130 25\"/><path d=\"M130 80 Q115 60 108 50\"/><path d=\"M130 70 Q148 50 152 42\"/><path d=\"M130 92 Q122 70 118 62\"/></g>" +
    el(130, 24, 3, 6, "#e6c36a") + el(124, 32, 3, 5, "#e6c36a") + el(136, 33, 3, 5, "#e6c36a") +
    "<path d=\"M160 72 Q180 98 200 72 Z\" fill=\"#ffffff\" " + INK + " stroke-width=\"0.8\"/>" +
    "<path d=\"M162 72 Q180 62 198 72\" fill=\"#f7f3e8\" " + INK + " stroke-width=\"0.5\"/>" +
    arrow(210, 50, 250, 50) +
    "<circle cx=\"280\" cy=\"30\" r=\"11\" fill=\"#f3d3b5\" " + INK + " stroke-width=\"0.8\"/>" +
    "<g " + INK + " stroke-width=\"1.4\" fill=\"none\"><path d=\"M280 41 L280 72\"/><path d=\"M280 50 L264 62\"/><path d=\"M280 50 L296 62\"/><path d=\"M280 72 L270 92\"/><path d=\"M280 72 L290 92\"/></g>" +
    txt(35, 88, "Sun", "Mặt Trời") + txt(155, 108, "rice plant → rice", "cây lúa → cơm") + txt(280, 108, "Arun", "Arun") +
    txt(84, 42, "energy", "năng lượng") + txt(230, 42, "energy", "năng lượng") +
    txt(330, 20, "arrow =", "mũi tên =") + txt(330, 32, "energy passed on", "năng lượng truyền đi"));

  var figWeb = (function () {
    var N = {
      leopard: [110, 22, "leopard", "báo hoa mai", CARN], cheetah: [230, 22, "cheetah", "báo săn", CARN],
      hyena: [40, 82, "hyena", "linh cẩu", CARN], aardvark: [320, 82, "aardvark", "lợn đất", CARN],
      springbok: [100, 142, "springbok", "linh dương", HERB], zebra: [190, 142, "zebra", "ngựa vằn", HERB], termite: [290, 142, "termite", "mối", HERB],
      acacia: [140, 202, "acacia", "cây keo", PROD], grass: [240, 202, "grass", "cỏ", PROD]
    };
    var links = [["acacia", "springbok"], ["grass", "springbok"], ["grass", "zebra"], ["grass", "termite"],
      ["springbok", "hyena"], ["springbok", "leopard"], ["springbok", "cheetah"], ["zebra", "leopard"], ["zebra", "cheetah"],
      ["termite", "aardvark"], ["aardvark", "leopard"], ["aardvark", "cheetah"], ["hyena", "leopard"]];
    var clamp = function (v) { return Math.max(-24, Math.min(24, v)); };
    var s = "";
    links.forEach(function (l) {
      var a = N[l[0]], b = N[l[1]];
      s += arrow((a[0] + clamp((b[0] - a[0]) * 0.15)).toFixed(1), a[1] - 9, (b[0] + clamp((a[0] - b[0]) * 0.15)).toFixed(1), b[1] + 9);
    });
    Object.keys(N).forEach(function (k) { var n = N[k]; s += box(n[0], n[1], 62, [[n[2], n[3]]], n[4]); });
    s += "<rect x=\"2\" y=\"184\" width=\"8\" height=\"8\" fill=\"" + PROD + "\" " + INK + " stroke-width=\"0.5\"/>" + txt(13, 191, "producer", "sinh vật sản xuất", "start");
    s += "<rect x=\"2\" y=\"198\" width=\"8\" height=\"8\" fill=\"" + HERB + "\" " + INK + " stroke-width=\"0.5\"/>" + txt(13, 205, "herbivore", "động vật ăn thực vật", "start");
    s += "<rect x=\"2\" y=\"212\" width=\"8\" height=\"8\" fill=\"" + CARN + "\" " + INK + " stroke-width=\"0.5\"/>" + txt(13, 219, "carnivore", "động vật ăn thịt", "start");
    return svg("0 0 360 225", s);
  })();

  // ---------- 7.3 ----------
  var figApple = (function () {
    var s = "<path d=\"M70 28 Q74 18 80 12\" fill=\"none\" " + INK + " stroke-width=\"1.5\"/>" +
      "<path d=\"M78 16 Q95 8 100 18 Q88 24 78 16 Z\" fill=\"" + GREEN + "\" " + INK + " stroke-width=\"0.5\"/>" +
      "<circle cx=\"70\" cy=\"72\" r=\"45\" fill=\"#b9875a\" " + INK + " stroke-width=\"0.8\"/>";
    [[50, 50], [62, 58], [80, 48], [92, 66], [45, 75], [58, 88], [75, 80], [88, 95], [70, 100], [100, 82], [38, 62], [66, 70]].forEach(function (c, i) {
      s += "<circle cx=\"" + c[0] + "\" cy=\"" + c[1] + "\" r=\"" + (2 + i % 3) + "\" fill=\"#f5f0dc\" " + INK + " stroke-width=\"0.4\"/>";
    });
    return svg("0 0 330 125", s +
      lab(92, 66, 140, 45, "each spot: a colony of mould (a fungus)", "mỗi đốm: một khuẩn lạc mốc (một loại nấm)") +
      lab(110, 90, 140, 85, "brown and soft: the apple rots", "nâu và mềm: quả táo bị thối") +
      txt(143, 105, "decomposers are making it decay", "sinh vật phân giải đang làm nó phân huỷ", "start"));
  })();

  var figBread = (function () {
    function plate(cx) {
      return el(cx, 92, 62, 16, "#ffffff", " stroke-width=\"0.8\"") +
        "<path d=\"M" + (cx - 30) + " 92 L" + (cx - 30) + " 66 Q" + (cx - 30) + " 52 " + (cx - 16) + " 52 Q" + cx + " 44 " + (cx + 16) + " 52 Q" + (cx + 30) + " 52 " + (cx + 30) + " 66 L" + (cx + 30) + " 92 Z\" fill=\"#e9c98f\" " + INK + " stroke-width=\"0.7\"/>" +
        "<path d=\"M" + (cx - 50) + " 92 Q" + cx + " 10 " + (cx + 50) + " 92\" fill=\"none\" " + INK + " stroke-width=\"0.7\" stroke-dasharray=\"3 2\"/>";
    }
    return svg("0 0 340 130",
      "<rect x=\"175\" y=\"14\" width=\"150\" height=\"100\" rx=\"6\" fill=\"#e3f2fb\" " + INK + " stroke-width=\"0.6\"/>" +
      plate(80) + plate(250) +
      txt(80, 124, "warm place", "chỗ ấm") + txt(250, 124, "refrigerator (cold)", "tủ lạnh (lạnh)") +
      lab(110, 40, 140, 14, "plastic bag or food wrap", "túi ni lông hoặc màng bọc thực phẩm", "end") +
      txt(80, 74, "bread", "bánh mì"));
  })();

  var figMould = (function () {
    var s = "<path d=\"M15 115 L15 40 Q15 15 45 15 Q60 8 75 15 Q105 15 105 40 L105 115 Z\" fill=\"#e9c98f\" " + INK + " stroke-width=\"0.8\"/>" +
      el(45, 55, 12, 9, "#7fa7c9") + el(78, 85, 9, 7, "#7fa7c9") +
      "<circle cx=\"230\" cy=\"65\" r=\"55\" fill=\"#f4f4f4\" " + INK + " stroke-width=\"1\"/>" +
      "<line x1=\"57\" y1=\"55\" x2=\"175\" y2=\"60\" " + INK + " stroke-width=\"0.5\" stroke-dasharray=\"3 2\"/>";
    var t = "<g fill=\"none\" " + INK + " stroke-width=\"0.6\">";
    [["M180 90 Q210 70 240 92 T285 80"], ["M185 70 Q215 95 250 70 T280 55"], ["M200 110 Q205 80 230 60"], ["M245 112 Q240 85 260 60"]].forEach(function (p) { t += "<path d=\"" + p[0] + "\"/>"; });
    [[215, 40], [235, 35], [255, 42], [200, 52], [270, 50]].forEach(function (d) { t += "<line x1=\"" + d[0] + "\" y1=\"" + (d[1] + 25) + "\" x2=\"" + d[0] + "\" y2=\"" + d[1] + "\"/>"; });
    t += "</g>";
    [[215, 40], [235, 35], [255, 42], [200, 52], [270, 50]].forEach(function (d) { t += "<circle cx=\"" + d[0] + "\" cy=\"" + d[1] + "\" r=\"3\" fill=\"#333\"/>"; });
    return svg("0 0 330 140", s + t +
      lab(40, 62, 30, 128, "patch of mould", "mảng mốc", "below") +
      txt(230, 135, "through a microscope: tiny threads", "qua kính hiển vi: những sợi rất nhỏ"));
  })();

  // ---------- 7.4 ----------
  var figCycle = svg("0 0 340 170",
    box(170, 18, 90, [["plants grow", "thực vật lớn lên"]], PROD) +
    box(285, 85, 90, [["animals", "động vật"]], HERB) +
    box(170, 152, 120, [["dead bodies and dung", "xác và phân"]], "#e8e0d4") +
    box(55, 85, 100, [["decomposers", "sinh vật phân giải"], ["(fungi, bacteria)", "(nấm, vi khuẩn)"]], "#e3e3f6") +
    arrow(215, 22, 280, 72) + txt(270, 40, "eaten by", "bị ăn bởi") +
    arrow(280, 98, 215, 145) + txt(275, 130, "die, make waste", "chết, thải phân") +
    arrow(110, 152, 60, 106) + txt(62, 140, "fed on by", "làm thức ăn cho", "end") +
    arrow(60, 64, 125, 22) + txt(68, 36, "nutrients go", "chất dinh dưỡng", "end") + txt(68, 48, "back to the soil", "trở về đất", "end") +
    arrow(170, 140, 170, 32) + txt(174, 90, "(plants die too)", "(thực vật cũng chết)", "start"));

  var figWebDecomp = svg("0 0 360 150",
    box(130, 20, 60, [["python", "trăn"]], CARN) +
    box(40, 75, 64, [["fruit bat", "dơi ăn quả"]], HERB) +
    box(185, 75, 54, [["parrot", "vẹt"]], HERB) +
    box(130, 130, 60, [["banana", "cây chuối"]], PROD) +
    box(300, 75, 100, [["microorganisms", "vi sinh vật"]], "#e3e3f6") +
    arrow(115, 121, 52, 85) + arrow(145, 121, 178, 85) +
    arrow(52, 66, 112, 30) + arrow(178, 66, 145, 30) +
    arrow(162, 22, 250, 68) + arrow(213, 75, 248, 75) + arrow(162, 128, 250, 82) +
    arrowQ(55, 85, 160, 118, 250, 80));

  var figLog = (function () {
    var s = "<rect x=\"10\" y=\"70\" width=\"200\" height=\"40\" rx=\"18\" fill=\"#a7825a\" " + INK + " stroke-width=\"0.8\"/>" +
      el(205, 90, 10, 20, "#c9a882");
    [[50, 70], [80, 68], [115, 70], [150, 70]].forEach(function (c, i) {
      s += "<rect x=\"" + (c[0] - 2) + "\" y=\"" + (c[1] - 14) + "\" width=\"4\" height=\"14\" fill=\"#f4ead8\" " + INK + " stroke-width=\"0.5\"/>";
      s += "<path d=\"M" + (c[0] - 12 - i) + " " + (c[1] - 12) + " Q" + c[0] + " " + (c[1] - 30 - i * 2) + " " + (c[0] + 12 + i) + " " + (c[1] - 12) + " Z\" fill=\"#e8dcc0\" " + INK + " stroke-width=\"0.6\"/>";
    });
    s += "<g fill=\"none\" stroke=\"#ffffff\" stroke-width=\"0.8\"><path d=\"M25 85 Q60 100 95 88 T170 95\"/><path d=\"M30 100 Q70 85 110 100 T190 88\"/><path d=\"M60 80 Q80 95 70 105\"/></g>";
    return svg("0 0 330 125", s +
      lab(118, 50, 170, 22, "toadstools: easy to see", "nấm độc: dễ nhìn thấy") +
      txt(173, 36, "→ not microorganisms", "→ không phải vi sinh vật", "start") +
      lab(150, 94, 225, 70, "threads hidden inside the log", "các sợi nấm nằm trong khúc gỗ") +
      txt(228, 86, "are breaking it down", "đang phân huỷ gỗ", "start") +
      lab(60, 110, 60, 112, "dead log", "khúc gỗ chết", "below"));
  })();

  var figDDT = svg("0 0 360 80",
    box(55, 35, 104, [["prey with DDT", "con mồi có DDT"], ["in its body", "trong cơ thể"]], "#e3f2fb") +
    arrow(108, 35, 128, 35) +
    box(185, 35, 108, [["bird of prey eats", "chim săn mồi ăn"], ["the DDT too", "luôn cả DDT"]], CARN) +
    arrow(240, 35, 258, 35) +
    box(310, 35, 96, [["eggs with very", "trứng có vỏ"], ["thin shells break", "rất mỏng, dễ vỡ"]], "#fff6e0") +
    txt(180, 74, "DDT does not fully break down in an animal's body", "DDT không bị phân huỷ hết trong cơ thể con vật"));

  var figGraph = (function () {
    var X = function (yr) { return 50 + (yr - 1966) * 18; }, Y = function (v) { return 160 - v * 100; };
    var s = "<g stroke=\"#cccccc\" stroke-width=\"0.4\">";
    for (var v = 0; v <= 1.41; v += 0.2) s += "<line x1=\"50\" y1=\"" + Y(v).toFixed(1) + "\" x2=\"338\" y2=\"" + Y(v).toFixed(1) + "\"/>";
    for (var yr = 1966; yr <= 1982; yr += 2) s += "<line x1=\"" + X(yr) + "\" y1=\"20\" x2=\"" + X(yr) + "\" y2=\"160\"/>";
    s += "</g><line x1=\"50\" y1=\"160\" x2=\"338\" y2=\"160\" " + INK + " stroke-width=\"0.8\"/><line x1=\"50\" y1=\"20\" x2=\"50\" y2=\"160\" " + INK + " stroke-width=\"0.8\"/>";
    for (var t = 0; t <= 7; t++) { var val = (t * 0.2).toFixed(1); s += txt(46, Y(t * 0.2) + 3.5, val, val, "end"); }
    for (var y2 = 1966; y2 <= 1982; y2 += 2) s += txt(X(y2), 172, String(y2), String(y2));
    var d = [1.26, 0.72, 0.88, 0.84, 0.54, 0.60, 0.54, 0.78, 0.46, 0.78, 0.86, 0.96, 0.82, 0.98, 0.94, 1.12];
    var pts = d.map(function (v, i) { return X(1966 + i) + "," + Y(v).toFixed(1); });
    s += "<polyline points=\"" + pts.join(" ") + "\" fill=\"none\" stroke=\"#c0392b\" stroke-width=\"1.4\"/>";
    pts.forEach(function (p) { var c = p.split(","); s += "<circle cx=\"" + c[0] + "\" cy=\"" + c[1] + "\" r=\"2\" fill=\"#c0392b\"/>"; });
    s += arrow(X(1972), 196, X(1972), 176) + txt(X(1972) + 6, 194, "DDT ban (1972)", "cấm DDT (1972)", "start");
    s += txt(300, 194, "year", "năm");
    s += txt(12, 90, "average young per breeding area", "số chim non trung bình mỗi khu sinh sản", "middle", " transform=\"rotate(-90 12 90)\"");
    return svg("0 0 350 200", s);
  })();

  // Each part: its heading, ONE 💡 key idea, then short points (one fact each); ==…== marks the words to remember.
  (window.GAME_PAGE = window.GAME_PAGE || []).push({
    book: "s7", unit: 7,
    sections: {
      // ======================= 7.1 Microorganisms =======================
      "7.1": {
        defs: {
          "microorganism": { en: "a living thing so small that you can only see it clearly with a microscope", vi: "sinh vật sống nhỏ đến mức chỉ nhìn rõ được qua kính hiển vi" },
          "single-celled": { en: "made of only one cell", vi: "chỉ gồm một tế bào" },
          "bacteria": { en: "tiny single-celled microorganisms found everywhere (one: bacterium); most are harmless", vi: "những vi sinh vật đơn bào rất nhỏ, có ở khắp nơi (số ít: bacterium); phần lớn vô hại" },
          "fungi": { en: "living things such as moulds, yeast and mushrooms (one: fungus); only the microscopic ones are microorganisms", vi: "các sinh vật như mốc, nấm men, nấm mũ (số ít: fungus); chỉ loại cực nhỏ mới là vi sinh vật" },
          "protozoa": { en: "tiny animal-like microorganisms, often found in pond water (one: protozoan)", vi: "những vi sinh vật nhỏ giống động vật, hay gặp trong nước ao (số ít: protozoan)" },
          "algae": { en: "tiny plant-like microorganisms with chloroplasts (one: alga)", vi: "những vi sinh vật nhỏ giống thực vật, có lục lạp (số ít: alga)" },
          "mushroom": { en: "the large part of some fungi that grows above the ground; it is only a small part of the fungus", vi: "phần lớn mọc trên mặt đất của một số loài nấm; nó chỉ là một phần nhỏ của cơ thể nấm" },
          "toadstool": { en: "a large, easy-to-see part of a fungus, like a mushroom (many are poisonous)", vi: "phần to, dễ thấy của một loài nấm, giống nấm mũ (nhiều loại có độc)" },
          "yeast": { en: "a microscopic fungus made of single cells; it reproduces by budding", vi: "loài nấm cực nhỏ gồm các tế bào đơn lẻ; sinh sản bằng cách nảy chồi" },
          "colony": { en: "a group of many cells grown from one microorganism; big enough to see with your eyes", vi: "một đám nhiều tế bào lớn lên từ một vi sinh vật; đủ to để nhìn bằng mắt thường" },
          "Petri dish": { en: "a shallow, round glass or plastic dish with a lid, used to grow microorganisms", vi: "đĩa tròn, nông bằng thuỷ tinh hoặc nhựa, có nắp, dùng để nuôi vi sinh vật" },
          "agar jelly": { en: "a special jelly with nutrients in it, on which microorganisms can grow", vi: "loại thạch đặc biệt có chất dinh dưỡng, vi sinh vật có thể mọc trên đó" },
          "sterile": { en: "with every living thing on it killed", vi: "mọi sinh vật sống trên đó đều đã bị tiêu diệt" }
        },
        blocks: [
          { h: { en: "What is a microorganism?", vi: "Vi sinh vật là gì?" } },
          { key: { en: "A **microorganism** is a living thing ==so small you can only see it clearly with a microscope==.",
                   vi: "**Vi sinh vật (microorganism)** là sinh vật sống ==nhỏ đến mức chỉ nhìn rõ được qua kính hiển vi==." }, ideas: [0] },
          { pts: [
            { en: "Like every living organism, microorganisms are made of cells.",
              vi: "Giống mọi sinh vật, vi sinh vật được cấu tạo từ tế bào." },
            { en: "Many have just one cell: they are **single-celled**.",
              vi: "Nhiều vi sinh vật chỉ có một tế bào: chúng là sinh vật **đơn bào (single-celled)**." }
          ], ideas: [0] },
          { pts: [
            { en: "There are four main kinds: **bacteria**, microscopic **fungi**, **protozoa** and **algae**.",
              vi: "Có bốn loại chính: **vi khuẩn (bacteria)**, **nấm (fungi)** cực nhỏ, **động vật nguyên sinh (protozoa)** và **tảo (algae)**." },
            { en: "The word 'microscopic' matters: only very tiny fungi count as microorganisms.",
              vi: "Chữ “cực nhỏ” rất quan trọng: chỉ những loài nấm rất nhỏ mới được tính là vi sinh vật." }
          ], ideas: [1] },
          { q: [
            { en: "Getting started: name two diseases that bacteria cause in people. What other kinds of organism can cause disease?",
              vi: "Khởi động: kể tên hai bệnh do vi khuẩn gây ra ở người. Còn những loại sinh vật nào khác có thể gây bệnh?" }
          ] },

          { h: { en: "Bacteria", vi: "Vi khuẩn" } },
          { key: { en: "Bacteria are everywhere, and each one is ==a single, very tiny cell==.",
                   vi: "Vi khuẩn có ở khắp nơi, và mỗi con chỉ là ==một tế bào rất nhỏ==." }, ideas: [2] },
          { pts: [
            { en: "One of them is a bacterium; 'bacteria' means more than one.",
              vi: "Một con gọi là bacterium; “bacteria” là số nhiều." },
            { en: "A bacterium is much smaller than an animal cell or a plant cell.",
              vi: "Một vi khuẩn nhỏ hơn tế bào động vật hay tế bào thực vật rất nhiều." },
            { en: "About ==1000 bacteria lined up end to end== would fit into just 1 mm on your ruler.",
              vi: "Khoảng ==1000 vi khuẩn xếp nối đuôi nhau== chỉ vừa 1 mm trên thước kẻ của em." },
            { en: "Most bacteria are harmless – like the ones living in our digestive system. Only a few kinds make you ill.",
              vi: "Phần lớn vi khuẩn vô hại – như những con sống trong hệ tiêu hoá của chúng ta. Chỉ vài loại làm ta bị ốm." }
          ], ideas: [2] },
          { fig: { svg: figBacteria, caption: { en: "A bacterium is far smaller than plant and animal cells (drawing greatly magnified)", vi: "Vi khuẩn nhỏ hơn tế bào thực vật và động vật rất nhiều (hình đã phóng to rất nhiều)" } } },

          { h: { en: "Fungi", vi: "Nấm" } },
          { key: { en: "Some fungi are big, but most of a fungus is ==a tangle of very thin threads==.",
                   vi: "Có loài nấm to, nhưng phần lớn cơ thể nấm là ==một đám sợi rất mảnh rối vào nhau==." }, ideas: [3] },
          { pts: [
            { en: "One fungus, many fungi. **Mushrooms** and toadstools are large and easy to see.",
              vi: "Một cây nấm là fungus, nhiều là fungi. **Nấm mũ (mushroom)** và nấm độc to, dễ thấy." },
            { en: "**Toadstools** and mushrooms are only part of the fungus, and they appear only at certain times of year.",
              vi: "**Nấm độc (toadstool)** và nấm mũ chỉ là một phần của cơ thể nấm, và chỉ mọc vào một số thời điểm trong năm." },
            { en: "The rest is threads, often under the ground or inside a dead log – too thin to see without a microscope.",
              vi: "Phần còn lại là các sợi, thường ở dưới đất hoặc trong khúc gỗ chết – quá mảnh để thấy nếu không có kính hiển vi." }
          ], ideas: [3] },
          { fig: { svg: figMushroom, photo: {"src": "img/s7/p7-mycelium.webp", "w": 500, "h": 334, "by": "James Lindsey", "lic": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Mycelium_-_Lindsey_1b.jpg", "labels": [{"en": "fungus threads", "vi": "sợi nấm", "at": [31, 55], "to": [14, 76]}, {"en": "dead leaf", "vi": "lá chết", "at": [75, 38], "to": [82, 20]}]}, caption: { en: "A mushroom is only the small part of a fungus that you can see", vi: "Cây nấm mũ chỉ là phần nhỏ của cơ thể nấm mà em nhìn thấy" } } },
          { pts: [
            { en: "Some fungi never make mushrooms: they are single cells, not threads – so they are ==definitely microorganisms==.",
              vi: "Có loài nấm không bao giờ tạo nấm mũ: chúng là các tế bào đơn lẻ, không phải sợi – nên ==chắc chắn là vi sinh vật==." },
            { en: "**Yeast** is one. The white 'powder' on grapes is millions of yeast cells feeding on the sugar in the grapes.",
              vi: "**Nấm men (yeast)** là một ví dụ. Lớp “bột” trắng trên quả nho là hàng triệu tế bào nấm men đang ăn đường trong quả." },
            { en: "Under a microscope, small buds grow out of some yeast cells: this is how yeast reproduces.",
              vi: "Dưới kính hiển vi, có những chồi nhỏ mọc ra từ một số tế bào nấm men: đó là cách nấm men sinh sản." }
          ], ideas: [4] },
          { fig: { svg: figYeast, photo: {"src": "img/s7/p7-yeast.webp", "w": 960, "h": 727, "by": "Mogana Das Murtey, Patchamuthu Ramasamy", "lic": "CC BY 3.0", "page": "https://commons.wikimedia.org/wiki/File:Saccharomyces_cerevisiae_SEM.jpg", "labels": [{"en": "yeast cell", "vi": "tế bào nấm men", "at": [56, 47], "to": [50, 28]}, {"en": "bud: a new cell growing", "vi": "chồi: tế bào mới mọc ra", "at": [66, 72], "to": [78, 58]}]}, caption: { en: "Yeast cells seen through a microscope", vi: "Tế bào nấm men nhìn qua kính hiển vi" } } },
          { q: [
            { en: "Viruses are even smaller than bacteria. Suggest why they are not usually called microorganisms.",
              vi: "Virus còn nhỏ hơn vi khuẩn. Thử giải thích vì sao người ta thường không gọi chúng là vi sinh vật." },
            { en: "You can see yeast on the surface of fruit. So why is yeast still classed as a microorganism?",
              vi: "Em có thể thấy nấm men trên vỏ trái cây. Vậy vì sao nấm men vẫn được xếp vào vi sinh vật?" }
          ] },

          { h: { en: "Growing microorganisms", vi: "Nuôi vi sinh vật" } },
          { key: { en: "One cell divides again and again into a **colony** – ==big enough to see with your eyes==.",
                   vi: "Một tế bào phân chia liên tục tạo thành **khuẩn lạc (colony)** – ==đủ to để nhìn bằng mắt thường==." }, ideas: [5] },
          { pts: [
            { en: "A single microorganism is too small to see without a microscope.",
              vi: "Một vi sinh vật đơn lẻ quá nhỏ để thấy nếu không có kính hiển vi." },
            { en: "Left to grow, one cell of a bacterium or fungus divides over and over into a collection of many cells.",
              vi: "Nếu được để phát triển, một tế bào vi khuẩn hay nấm phân chia hết lần này đến lần khác thành một tập hợp nhiều tế bào." }
          ], ideas: [5] },
          { pts: [
            { en: "This can be done safely in the lab, in a **Petri dish** holding a special **agar jelly**.",
              vi: "Việc này làm an toàn được trong phòng thí nghiệm, trong **đĩa Petri (Petri dish)** có lớp **thạch agar (agar jelly)** đặc biệt." },
            { en: "The jelly contains nutrients for the microorganisms.",
              vi: "Thạch chứa chất dinh dưỡng cho vi sinh vật." },
            { en: "The dish and jelly must be **sterile**: ==any living things on them have been killed==.",
              vi: "Đĩa và thạch phải **vô trùng (sterile)**: ==mọi sinh vật sống trên đó đều đã bị tiêu diệt==." }
          ], ideas: [6] },
          { fig: { svg: figPetri, photo: {"src": "img/s7/p7-petri.webp", "w": 1000, "h": 638, "by": "Frankincense Diala", "lic": "CC0", "page": "https://commons.wikimedia.org/wiki/File:Petri_Dish_or_Culture_Plate_containing_agar_medium_used_for_stool_culture.jpg", "labels": [{"en": "Petri dish", "vi": "đĩa Petri", "at": [85, 58], "to": [86, 86]}, {"en": "agar jelly", "vi": "thạch agar", "at": [50, 40], "to": [30, 22]}]}, caption: { en: "A Petri dish containing agar jelly", vi: "Đĩa Petri chứa thạch agar" } } },

          { h: { en: "Growing microorganisms from the air", vi: "Nuôi vi sinh vật từ không khí" } },
          { key: { en: "Microorganisms float unseen in the air – agar jelly lets you grow them into colonies you can see.",
                   vi: "Vi sinh vật lơ lửng vô hình trong không khí – thạch agar giúp em nuôi chúng thành khuẩn lạc nhìn thấy được." }, ideas: [7] },
          { pts: [
            { en: "You need: a sterile Petri dish with sterile agar jelly, some sticky tape, and a pen that can write on plastic.",
              vi: "Cần: một đĩa Petri vô trùng chứa thạch agar vô trùng, băng dính và bút viết được trên nhựa." },
            { en: "Safety: ==do not breathe or talk over the jelly== – you do not want to grow bacteria from your breath.",
              vi: "An toàn: ==không thở hay nói chuyện ngay trên mặt thạch== – em không muốn nuôi vi khuẩn từ hơi thở của mình." },
            { en: "What grows is very unlikely to be harmful, but keep the lid on after step 2 so you cannot touch or breathe it in.",
              vi: "Thứ mọc lên rất khó có hại, nhưng hãy giữ nắp đậy sau bước 2 để không chạm vào hay hít phải chúng." }
          ], ideas: [7] },
          { pts: [
            { en: "1. Take the lid off for about 5–10 minutes, so microorganisms from the air land on the jelly.",
              vi: "1. Mở nắp khoảng 5–10 phút để vi sinh vật trong không khí rơi lên thạch." },
            { en: "2. Put the lid back and fasten it on with sticky tape.",
              vi: "2. Đậy nắp lại và dán chặt bằng băng dính." },
            { en: "3. Turn the dish upside down, so water droplets cannot make puddles on the jelly and drown the microorganisms.",
              vi: "3. Lật úp đĩa để giọt nước không đọng thành vũng trên thạch làm chết đuối vi sinh vật." },
            { en: "4. Write your name and the date on the bottom of the dish.",
              vi: "4. Ghi tên em và ngày vào đáy đĩa." },
            { en: "5. Leave it in a safe place for a few days – ==do not take the lid off==.",
              vi: "5. Để đĩa ở nơi an toàn vài ngày – ==không được mở nắp==." }
          ], ideas: [8] },
          { fig: { svg: figTape, caption: { en: "Taping the lid onto the dish", vi: "Dán nắp vào đĩa" } } },
          { pts: [
            { en: "6. After a few days, look at the jelly: colonies of bacteria and fungi are growing. ==Each began as one microorganism==.",
              vi: "6. Sau vài ngày, quan sát mặt thạch: các khuẩn lạc vi khuẩn và nấm đang mọc. ==Mỗi khuẩn lạc bắt đầu từ một vi sinh vật==." },
            { en: "Bacteria colonies usually have smooth edges; fungus colonies are usually furry or have rough edges.",
              vi: "Khuẩn lạc vi khuẩn thường có mép nhẵn; khuẩn lạc nấm thường xù lông hoặc mép xù xì." }
          ], ideas: [9] },
          { fig: { svg: figColonies, caption: { en: "Colonies on the agar jelly after a few days", vi: "Các khuẩn lạc trên thạch agar sau vài ngày" } } },
          { q: [
            { en: "The jelly contains nutrients for the microorganisms. Suggest what 'nutrients' means. (More in Topic 7.4.)",
              vi: "Thạch chứa chất dinh dưỡng cho vi sinh vật. Thử đoán “chất dinh dưỡng” nghĩa là gì. (Xem thêm ở Bài 7.4.)" },
            { en: "Suggest why the Petri dish and the agar jelly must be sterile.",
              vi: "Thử giải thích vì sao đĩa Petri và thạch agar phải vô trùng." },
            { en: "Draw the colonies on your jelly. Label which are colonies of bacteria and which are colonies of fungi.",
              vi: "Vẽ các khuẩn lạc trên đĩa thạch của em. Ghi chú đâu là khuẩn lạc vi khuẩn, đâu là khuẩn lạc nấm." }
          ] },

          { h: { en: "Microscopic algae and protozoa", vi: "Tảo và động vật nguyên sinh cực nhỏ" } },
          { key: { en: "Pond water is full of tiny life: plant-like ==algae== and animal-like ==protozoa==.",
                   vi: "Nước ao đầy sự sống tí hon: ==tảo== giống thực vật và ==động vật nguyên sinh== giống động vật." }, ideas: [10] },
          { pts: [
            { en: "Look at pond water through a microscope and you will see many tiny living organisms.",
              vi: "Nhìn nước ao qua kính hiển vi, em sẽ thấy rất nhiều sinh vật sống tí hon." },
            { en: "Algae (one: alga) are plant-like. Protozoa (one: protozoan) are animal-like.",
              vi: "Tảo (số ít: alga) giống thực vật. Động vật nguyên sinh (số ít: protozoan) giống động vật." },
            { en: "Some of them are not single-celled: their cells are joined together.",
              vi: "Một số không phải đơn bào: các tế bào của chúng nối liền với nhau." }
          ], ideas: [10] },
          { fig: { svg: figPond, photo: {"src": "img/s7/p7-spirogyra.webp", "w": 768, "h": 595, "by": "Wiedehopf20", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:The_freshwater_alga_Spirogyra.jpg", "labels": [{"en": "one cell", "vi": "một tế bào", "at": [38, 38], "to": [18, 22]}, {"en": "cell wall", "vi": "thành tế bào", "at": [61, 27], "to": [45, 9]}, {"en": "chloroplast", "vi": "lục lạp", "at": [80, 13], "to": [86, 32]}, {"en": "alga: cells in a chain", "vi": "tảo: tế bào nối thành chuỗi", "at": [50, 72], "to": [40, 91]}]}, caption: { en: "Microorganisms in a drop of pond water", vi: "Vi sinh vật trong một giọt nước ao" } } },
          { q: [
            { en: "Some microorganisms in the book's photo of pond water are not single-celled. How are their cells arranged?",
              vi: "Một số vi sinh vật trong ảnh nước ao của sách không phải đơn bào. Các tế bào của chúng sắp xếp thế nào?" },
            { en: "Draw one microorganism with cells like animal cells and one with cells like plant cells. Label the differences.",
              vi: "Vẽ một vi sinh vật có tế bào giống tế bào động vật và một vi sinh vật có tế bào giống tế bào thực vật. Ghi chú các điểm khác nhau." }
          ] }
        ]
      },

      // ======================= 7.2 Food chains and webs =======================
      "7.2": {
        defs: {
          "ecology": { en: "the study of living things in their environment and how they affect one another", vi: "môn học về sinh vật trong môi trường của chúng và cách chúng ảnh hưởng lẫn nhau" },
          "food chain": { en: "a diagram with arrows showing how energy, as food, passes from one organism to the next", vi: "sơ đồ có mũi tên cho thấy năng lượng (dưới dạng thức ăn) truyền từ sinh vật này sang sinh vật khác" },
          "food web": { en: "a diagram of many linked food chains, showing how organisms in one place are joined by what they eat", vi: "sơ đồ gồm nhiều chuỗi thức ăn nối với nhau, cho thấy các sinh vật ở một nơi liên hệ qua việc ăn" },
          "producer": { en: "an organism that makes its own food using energy from the Sun – a plant; it starts every food chain", vi: "sinh vật tự tạo thức ăn nhờ năng lượng Mặt Trời – thực vật; nó luôn đứng đầu chuỗi thức ăn" },
          "consumer": { en: "an organism that gets its energy by eating ready-made food (plants or other animals)", vi: "sinh vật lấy năng lượng bằng cách ăn thức ăn có sẵn (thực vật hoặc động vật khác)" },
          "herbivore": { en: "a consumer that eats only plants", vi: "sinh vật tiêu thụ chỉ ăn thực vật" },
          "carnivore": { en: "a consumer that eats other animals", vi: "sinh vật tiêu thụ ăn động vật khác" },
          "predator": { en: "an animal that catches, kills and eats other animals", vi: "động vật bắt, giết và ăn động vật khác" },
          "prey": { en: "an animal that is caught and eaten by a predator", vi: "động vật bị kẻ săn mồi bắt và ăn thịt" }
        },
        blocks: [
          { h: { en: "Microorganisms in the environment", vi: "Vi sinh vật trong môi trường" } },
          { key: { en: "**Ecology** studies organisms in their environment: ==living things that share a place affect one another==.",
                   vi: "**Sinh thái học (ecology)** nghiên cứu sinh vật trong môi trường: ==các sinh vật sống chung một nơi ảnh hưởng lẫn nhau==." }, ideas: [0] },
          { pts: [
            { en: "One kind of animal may eat another animal.",
              vi: "Loài động vật này có thể ăn động vật khác." },
            { en: "A plant may give an animal shelter.",
              vi: "Một cây có thể là nơi trú ẩn cho động vật." }
          ], ideas: [0] },
          { pts: [
            { en: "Microorganisms have important jobs in the environment – including in **food chains** and **food webs**.",
              vi: "Vi sinh vật có vai trò quan trọng trong môi trường – kể cả trong **chuỗi thức ăn (food chain)** và **lưới thức ăn (food web)**." },
            { en: "This topic: how food chains and webs show energy, in the form of food, passing between plants and animals.",
              vi: "Bài này: chuỗi và lưới thức ăn cho thấy năng lượng (dưới dạng thức ăn) truyền giữa thực vật và động vật như thế nào." },
            { en: "The next topic: where microorganisms fit into them.",
              vi: "Bài sau: vi sinh vật nằm ở đâu trong các chuỗi và lưới đó." }
          ], ideas: [1] },
          { q: [
            { en: "Getting started: tigers eat deer, and deer eat grass. Write this as a food chain. Tigers also eat langur monkeys, and leopards also eat deer – add them to make a food web.",
              vi: "Khởi động: hổ ăn hươu, hươu ăn cỏ. Hãy viết thành một chuỗi thức ăn. Hổ còn ăn khỉ voọc, và báo hoa mai cũng ăn hươu – thêm vào để tạo một lưới thức ăn." }
          ] },

          { h: { en: "Food chains", vi: "Chuỗi thức ăn" } },
          { key: { en: "The energy in all food ==begins in the Sun==; plants use sunlight to make their own food.",
                   vi: "Năng lượng trong mọi thức ăn ==bắt nguồn từ Mặt Trời==; thực vật dùng ánh sáng để tự tạo thức ăn." }, ideas: [2] },
          { pts: [
            { en: "Arun has chicken and rice for lunch and gets lots of energy: the food you eat gives you energy.",
              vi: "Arun ăn trưa cơm gà và có nhiều năng lượng: thức ăn em ăn cho em năng lượng." },
            { en: "But how did the energy get into the food? Energy from the Sun reaches the Earth as sunlight.",
              vi: "Nhưng năng lượng vào thức ăn bằng cách nào? Năng lượng Mặt Trời tới Trái Đất dưới dạng ánh sáng." },
            { en: "Plants use it to make food. Some of the energy is stored in their roots, stems, fruits and leaves.",
              vi: "Thực vật dùng nó để tạo thức ăn. Một phần năng lượng được dự trữ ở rễ, thân, quả và lá." }
          ], ideas: [2] },
          { pts: [
            { en: "When an animal such as Arun eats part of a plant, it eats the food the plant made: this is ==energy transfer==.",
              vi: "Khi một con vật như Arun ăn một phần của cây, nó ăn thức ăn cây đã tạo ra: đó là ==sự truyền năng lượng==." },
            { en: "A food chain shows it: Sun → rice → Arun. ==The arrows show energy being passed on==.",
              vi: "Chuỗi thức ăn thể hiện điều đó: Mặt Trời → lúa → Arun. ==Mũi tên cho thấy năng lượng được truyền đi==." }
          ], ideas: [3] },
          { fig: { svg: figArun, caption: { en: "Arun's food chain", vi: "Chuỗi thức ăn của Arun" }, wide: true } },
          { pts: [
            { en: "The first organism in a food chain is the **producer**: a plant, which uses the Sun's energy to produce food.",
              vi: "Sinh vật đầu tiên trong chuỗi là **sinh vật sản xuất (producer)**: một cây xanh, dùng năng lượng Mặt Trời để tạo thức ăn." },
            { en: "So ==every food chain begins with a plant==.",
              vi: "Vì vậy ==mọi chuỗi thức ăn đều bắt đầu bằng thực vật==." }
          ], ideas: [4] },
          { pts: [
            { en: "Every other organism in the chain is a **consumer**. Animals are always consumers.",
              vi: "Mọi sinh vật khác trong chuỗi là **sinh vật tiêu thụ (consumer)**. Động vật luôn là sinh vật tiêu thụ." },
            { en: "They must eat (consume) ready-made food – plants or other animals – to get their energy.",
              vi: "Chúng phải ăn (tiêu thụ) thức ăn có sẵn – thực vật hoặc động vật khác – để lấy năng lượng." }
          ], ideas: [5] },
          { pts: [
            { en: "**Herbivores** are consumers that eat only plants.",
              vi: "**Động vật ăn thực vật (herbivore)** là sinh vật tiêu thụ chỉ ăn thực vật." },
            { en: "**Carnivores** are consumers that eat other animals.",
              vi: "**Động vật ăn thịt (carnivore)** là sinh vật tiêu thụ ăn động vật khác." }
          ], ideas: [6] },
          { pts: [
            { en: "**Predators** catch, kill and eat other animals. The animals they eat are their **prey**.",
              vi: "**Kẻ săn mồi (predator)** bắt, giết và ăn động vật khác. Những con bị chúng ăn là **con mồi (prey)**." }
          ], ideas: [7] },
          { q: [
            { en: "The chicken Arun ate had eaten wheat, a plant. Draw a food chain showing how energy passed from the Sun to Arun when he ate the chicken.",
              vi: "Con gà Arun ăn đã ăn lúa mì (một loài cây). Vẽ chuỗi thức ăn cho thấy năng lượng truyền từ Mặt Trời đến Arun khi cậu ăn thịt gà." },
            { en: "Draw a food chain showing how energy from the Sun passed into you when you ate something for breakfast or lunch.",
              vi: "Vẽ chuỗi thức ăn cho thấy năng lượng Mặt Trời đã vào cơ thể em khi em ăn một món trong bữa sáng hoặc bữa trưa." }
          ] },

          { h: { en: "Food webs", vi: "Lưới thức ăn" } },
          { key: { en: "A **food web** joins many food chains: ==it shows how the organisms in one place are linked by what they eat==.",
                   vi: "**Lưới thức ăn (food web)** nối nhiều chuỗi thức ăn: ==cho thấy các sinh vật ở một nơi liên hệ với nhau qua việc ăn==." }, ideas: [8] },
          { pts: [
            { en: "Two food chains on the African plains: acacia tree → springbok → cheetah, and grass → termite → aardvark → leopard.",
              vi: "Hai chuỗi thức ăn trên đồng cỏ châu Phi: cây keo → linh dương → báo săn, và cỏ → mối → lợn đất → báo hoa mai." },
            { en: "A food web joins these chains, and some other organisms, by their feeding habits.",
              vi: "Lưới thức ăn nối các chuỗi này, cùng một số sinh vật khác, theo thói quen ăn uống của chúng." },
            { en: "Trace acacia → springbok → cheetah with your finger: you follow the path of the energy. Then try grass to leopard.",
              vi: "Lấy ngón tay dò cây keo → linh dương → báo săn: em đang lần theo đường đi của năng lượng. Rồi thử từ cỏ đến báo hoa mai." }
          ], ideas: [8] },
          { fig: { svg: figWeb, caption: { en: "A food web on the African plains: each arrow points from the food to the animal that eats it", vi: "Lưới thức ăn trên đồng cỏ châu Phi: mỗi mũi tên chỉ từ thức ăn đến con vật ăn nó" }, wide: true } },
          { pts: [
            { en: "At the bottom: acacia and grass. Springbok, zebras and termites eat grass; springbok also eat acacia.",
              vi: "Ở dưới cùng: cây keo và cỏ. Linh dương, ngựa vằn và mối ăn cỏ; linh dương còn ăn cây keo." },
            { en: "Hyenas, leopards and cheetahs eat springbok; leopards and cheetahs also eat zebras.",
              vi: "Linh cẩu, báo hoa mai và báo săn ăn linh dương; báo hoa mai và báo săn còn ăn ngựa vằn." },
            { en: "Aardvarks eat termites; leopards and cheetahs eat aardvarks; leopards eat hyenas too. ==9 organisms, 13 arrows==.",
              vi: "Lợn đất ăn mối; báo hoa mai và báo săn ăn lợn đất; báo hoa mai còn ăn linh cẩu. ==9 sinh vật, 13 mũi tên==." }
          ], ideas: [9] },
          { q: [
            { en: "Write down **two** more food chains that you can find in the food web.",
              vi: "Viết thêm **hai** chuỗi thức ăn em tìm thấy trong lưới thức ăn." },
            { en: "Name the **two** producers in the food web.", vi: "Kể tên **hai** sinh vật sản xuất trong lưới thức ăn." },
            { en: "How many consumers are there in the food web?", vi: "Lưới thức ăn có bao nhiêu sinh vật tiêu thụ?" },
            { en: "How many herbivores are there in the food web?", vi: "Lưới thức ăn có bao nhiêu động vật ăn thực vật?" },
            { en: "Name **two** carnivores from the food web.", vi: "Kể tên **hai** động vật ăn thịt trong lưới thức ăn." },
            { en: "Name **two** predators and their prey from the food web.", vi: "Kể tên **hai** kẻ săn mồi và con mồi của chúng trong lưới thức ăn." }
          ] },

          { h: { en: "Describing a food web", vi: "Mô tả một lưới thức ăn" } },
          { key: { en: "Turning words into arrows is a good test: ==each arrow points from the food to the eater==.",
                   vi: "Chuyển lời mô tả thành mũi tên là một phép thử hay: ==mỗi mũi tên chỉ từ thức ăn đến kẻ ăn nó==." }, ideas: [10] },
          { pts: [
            { en: "Work in a group of four or five, with a food web diagram, cards, lined paper and arrows cut from card or paper.",
              vi: "Làm theo nhóm 4–5 bạn, với một sơ đồ lưới thức ăn, các tấm thẻ, giấy kẻ dòng và mũi tên cắt từ bìa hoặc giấy." },
            { en: "1. Write each organism's name on its own card.",
              vi: "1. Viết tên mỗi sinh vật lên một tấm thẻ riêng." },
            { en: "2. On lined paper write descriptions, e.g. 'Springbok eat acacia trees.' or 'Termites are eaten by aardvarks.'",
              vi: "2. Viết các câu mô tả lên giấy kẻ dòng, ví dụ “Linh dương ăn cây keo.” hoặc “Mối bị lợn đất ăn.”" },
            { en: "3. Another group uses your cards, arrows and descriptions to build the food web.",
              vi: "3. Một nhóm khác dùng thẻ, mũi tên và câu mô tả của nhóm em để dựng lưới thức ăn." }
          ], ideas: [10] },
          { q: [
            { en: "Could the other group build the web from your descriptions? Did their arrows point the right way? How could you make your descriptions easier to follow?",
              vi: "Nhóm kia có dựng được lưới từ câu mô tả của em không? Mũi tên của họ có đúng chiều không? Làm sao để câu mô tả dễ hiểu hơn?" }
          ] },

          { h: { en: "Using a food web as a model", vi: "Dùng lưới thức ăn làm mô hình" } },
          { key: { en: "A food chain or web is a ==model==: it shows how organisms in one place depend on each other for food.",
                   vi: "Chuỗi hay lưới thức ăn là một ==mô hình==: cho thấy các sinh vật ở một nơi phụ thuộc nhau về thức ăn thế nào." }, ideas: [11] },
          { pts: [
            { en: "In a group of two or three, discuss how well the African food web shows what really happens on the plains.",
              vi: "Theo nhóm 2–3 bạn, thảo luận xem lưới thức ăn châu Phi thể hiện đúng thực tế trên đồng cỏ đến mức nào." },
            { en: "How complete is it? Could anyone draw a totally complete food web?",
              vi: "Nó đầy đủ đến đâu? Có ai vẽ được một lưới thức ăn hoàn toàn đầy đủ không?" }
          ], ideas: [11] },
          { q: [
            { en: "Copy and complete: 'I think the food web is a useful model because …' and 'I think the food web is not a perfect model because …'.",
              vi: "Chép và hoàn thành: “Em nghĩ lưới thức ăn là mô hình hữu ích vì …” và “Em nghĩ lưới thức ăn không phải mô hình hoàn hảo vì …”." }
          ] }
        ]
      },

      // ======================= 7.3 Microorganisms and decay =======================
      "7.3": {
        defs: {
          "mould": { en: "a microscopic fungus that grows as furry spots or patches on food", vi: "loại nấm cực nhỏ mọc thành đốm hoặc mảng xù lông trên thức ăn" },
          "decay": { en: "to be broken down slowly by microorganisms", vi: "bị vi sinh vật phân huỷ dần" },
          "decomposer": { en: "an organism that makes dead things and waste decay, such as some bacteria and fungi", vi: "sinh vật làm xác chết và chất thải phân huỷ, như một số vi khuẩn và nấm" },
          "organic matter": { en: "any substance that was made by a living organism (a plant or an animal)", vi: "bất kì chất nào do một sinh vật sống (thực vật hay động vật) tạo ra" },
          "rot": { en: "to go bad, brown and soft because microorganisms are breaking it down", vi: "bị hỏng, chuyển nâu và mềm do vi sinh vật phân huỷ" }
        },
        blocks: [
          { h: { en: "Decomposers and decay", vi: "Sinh vật phân giải và sự phân huỷ" } },
          { key: { en: "Microorganisms are everywhere – and many of them ==make dead things decay==.",
                   vi: "Vi sinh vật có ở khắp nơi – và nhiều loài ==làm vật chết bị phân huỷ==." }, ideas: [0] },
          { pts: [
            { en: "The food chains and webs in Topic 7.2 left out microorganisms.",
              vi: "Các chuỗi và lưới thức ăn ở Bài 7.2 không có vi sinh vật." },
            { en: "Yet they live in the air, the soil and water, on our skin and inside our bodies.",
              vi: "Thế nhưng chúng sống trong không khí, đất và nước, trên da và trong cơ thể chúng ta." }
          ], ideas: [0] },
          { pts: [
            { en: "Microorganisms grow on the surface of a spoiled apple. Each spot is millions of cells of microscopic fungi – a colony.",
              vi: "Vi sinh vật mọc trên bề mặt quả táo hỏng. Mỗi đốm là hàng triệu tế bào nấm cực nhỏ – một khuẩn lạc." },
            { en: "This kind of fungus is often called **mould**. The apple is mouldy.",
              vi: "Loại nấm này thường được gọi là **mốc (mould)**. Quả táo bị mốc." }
          ], ideas: [1] },
          { fig: { svg: figApple, photo: {"src": "img/s7/p7-apple.webp", "w": 640, "h": 765, "by": "Stiller Beobachter", "lic": "CC BY 2.0", "page": "https://commons.wikimedia.org/wiki/File:Mouldy_-_Flickr_-_Stiller_Beobachter.jpg", "labels": [{"en": "spot: colony of mould", "vi": "đốm: khuẩn lạc nấm mốc", "at": [35, 71], "to": [24, 91]}, {"en": "soft and rotting", "vi": "mềm và đang thối", "at": [52, 62], "to": [76, 90]}]}, caption: { en: "A mouldy apple: the spots are colonies of fungi", vi: "Quả táo bị mốc: các đốm là khuẩn lạc nấm" } } },
          { pts: [
            { en: "The microorganisms have changed the apple: they have made it **decay**.",
              vi: "Vi sinh vật đã làm quả táo thay đổi: chúng làm nó **phân huỷ (decay)**." },
            { en: "Organisms that make things decay are **decomposers** – many microorganisms, including some bacteria and microscopic fungi.",
              vi: "Sinh vật làm vật khác phân huỷ là **sinh vật phân giải (decomposer)** – gồm nhiều vi sinh vật, như một số vi khuẩn và nấm cực nhỏ." }
          ], ideas: [2] },
          { pts: [
            { en: "Any substance made by a living plant or animal is **organic matter**.",
              vi: "Bất kì chất nào do thực vật hay động vật sống tạo ra là **chất hữu cơ (organic matter)**." },
            { en: "Apples come from plants, which are living organisms – so apples are organic matter.",
              vi: "Táo đến từ cây, mà cây là sinh vật sống – nên táo là chất hữu cơ." }
          ], ideas: [3] },
          { pts: [
            { en: "Some microorganisms break organic matter down as they feed on it.",
              vi: "Một số vi sinh vật phân huỷ chất hữu cơ khi chúng ăn nó." },
            { en: "The fungi turned the crisp, fresh apple brown and soft: they made it **rot**.",
              vi: "Nấm đã biến quả táo giòn, tươi thành nâu và mềm: chúng làm nó **thối rữa (rot)**." }
          ], ideas: [4] },
          { q: [
            { en: "Getting started: in a group of three, find three different ways to finish the sentence 'A microorganism is …'.",
              vi: "Khởi động: theo nhóm ba bạn, tìm ba cách khác nhau để hoàn thành câu “Vi sinh vật là …”." }
          ] },

          { h: { en: "What can microorganisms decay?", vi: "Vi sinh vật có thể phân huỷ những gì?" } },
          { key: { en: "Ask: ==was it made by a living thing?== If so, it is organic matter, and microorganisms can decay it.",
                   vi: "Hãy hỏi: ==nó có do sinh vật sống tạo ra không?== Nếu có, đó là chất hữu cơ, và vi sinh vật có thể phân huỷ nó." }, ideas: [5] },
          { pts: [
            { en: "Think about the questions quietly on your own first, then discuss with a partner, then share with the class.",
              vi: "Trước hết tự suy nghĩ một mình, sau đó thảo luận với bạn bên cạnh, rồi chia sẻ với cả lớp." }
          ], ideas: [5] },
          { q: [
            { en: "Which of these are made of organic matter: bread, water, leather, rock, wood, fruit?",
              vi: "Thứ nào sau đây làm từ chất hữu cơ: bánh mì, nước, da thuộc, đá, gỗ, trái cây?" },
            { en: "Think of **two** more things made of organic matter, and **two** that are not.",
              vi: "Nghĩ thêm **hai** thứ làm từ chất hữu cơ và **hai** thứ không phải." },
            { en: "Which things in your answers can be broken down by microorganisms?",
              vi: "Những thứ nào trong câu trả lời của em có thể bị vi sinh vật phân huỷ?" }
          ] },
          { pts: [
            { en: "Decay by microorganisms can be a nuisance – for example, ==it spoils our food==.",
              vi: "Sự phân huỷ do vi sinh vật có thể gây hại – ví dụ, ==nó làm hỏng thức ăn của ta==." },
            { en: "But it can also be useful: Topic 7.4 shows why.",
              vi: "Nhưng nó cũng có thể có ích: Bài 7.4 sẽ cho thấy vì sao." }
          ], ideas: [6] },
          { q: [
            { en: "Some microorganisms are decomposers. Explain what this means.", vi: "Một số vi sinh vật là sinh vật phân giải. Giải thích điều này nghĩa là gì." },
            { en: "Describe **one** way in which decay by microorganisms is not useful.", vi: "Mô tả **một** trường hợp sự phân huỷ do vi sinh vật không có ích." },
            { en: "Suggest **one** way in which decay by microorganisms is useful.", vi: "Nêu **một** trường hợp sự phân huỷ do vi sinh vật có ích." }
          ] },

          { h: { en: "Investigating how temperature affects decay by microorganisms", vi: "Tìm hiểu nhiệt độ ảnh hưởng thế nào đến sự phân huỷ do vi sinh vật" } },
          { key: { en: "Does temperature change how fast bread decays? ==Collect results carefully and let them decide==.",
                   vi: "Nhiệt độ có làm bánh mì phân huỷ nhanh chậm khác nhau không? ==Thu kết quả cẩn thận và để kết quả quyết định==." }, ideas: [7] },
          { pts: [
            { en: "This gives you practice in collecting results carefully and using them to make a conclusion.",
              vi: "Thí nghiệm giúp em luyện thu thập kết quả cẩn thận và dùng chúng để rút ra kết luận." },
            { en: "You need: 2 similar pieces of bread, 2 paper plates, 2 plastic bags or some clear food wrap, and a dropper pipette.",
              vi: "Cần: 2 miếng bánh mì giống nhau, 2 đĩa giấy, 2 túi ni lông hoặc màng bọc thực phẩm trong, và một ống nhỏ giọt." }
          ], ideas: [7] },
          { pts: [
            { en: "1. Put the two similar pieces of bread onto the two paper plates.",
              vi: "1. Đặt hai miếng bánh mì giống nhau lên hai đĩa giấy." },
            { en: "2. Add a little water to both pieces – ==not too wet==.",
              vi: "2. Nhỏ một ít nước lên cả hai miếng – ==đừng để quá ướt==." },
            { en: "3. Leave the bread open to the air for about 30 minutes, then cover each plate with a plastic bag or food wrap.",
              vi: "3. Để bánh ngoài không khí khoảng 30 phút, rồi bọc mỗi đĩa bằng túi ni lông hoặc màng bọc thực phẩm." },
            { en: "4. Put one plate in a warm place and the other in a refrigerator.",
              vi: "4. Đặt một đĩa ở chỗ ấm, đĩa kia trong tủ lạnh." },
            { en: "5. Record how each piece of bread looks every day, for several days.",
              vi: "5. Ghi lại hình dạng mỗi miếng bánh mỗi ngày, trong vài ngày." }
          ], ideas: [8] },
          { fig: { svg: figBread, caption: { en: "Only the temperature is different", vi: "Chỉ có nhiệt độ là khác nhau" } } },
          { pts: [
            { en: "Mould grows on bread in patches – for example, blue mould.",
              vi: "Mốc mọc trên bánh mì thành từng mảng – ví dụ mốc xanh lam." },
            { en: "Through a microscope you can see that ==bread mould is made of tiny threads==.",
              vi: "Qua kính hiển vi, em thấy ==mốc bánh mì được tạo bởi những sợi rất nhỏ==." }
          ], ideas: [9] },
          { fig: { svg: figMould, photo: {"src": "img/s7/p7-bread.webp", "w": 820, "h": 615, "by": "WDKeeper", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Rhizopus_stolonifer4.JPG", "labels": [{"en": "black spore case", "vi": "túi bào tử màu đen", "at": [35.3, 25.6], "to": [22, 9]}, {"en": "tiny threads", "vi": "những sợi rất nhỏ", "at": [62, 60], "to": [74, 82]}]}, caption: { en: "Bread mould, with your eyes and through a microscope", vi: "Mốc bánh mì nhìn bằng mắt và qua kính hiển vi" } } },
          { q: [
            { en: "Compare the results for the bread in the warm place and the bread in the cold place.",
              vi: "So sánh kết quả của miếng bánh ở chỗ ấm và miếng bánh ở chỗ lạnh." },
            { en: "Did other people in your class get similar results? If not, suggest reasons for the differences.",
              vi: "Các bạn khác trong lớp có kết quả giống em không? Nếu không, thử nêu lí do của sự khác nhau." },
            { en: "Make a conclusion from the results of your investigation.",
              vi: "Rút ra kết luận từ kết quả thí nghiệm của em." }
          ] },
          { pts: [
            { en: "Your conclusion must come from ==your actual results==, not from what you thought would happen.",
              vi: "Kết luận phải dựa trên ==kết quả thật của em==, không phải điều em nghĩ sẽ xảy ra." },
            { en: "Check yourself: same water on each piece? A careful record every day? Results clear enough for someone else to follow?",
              vi: "Tự kiểm tra: lượng nước mỗi miếng như nhau? Ghi chép cẩn thận mỗi ngày? Kết quả rõ ràng để người khác hiểu được?" },
            { en: "Write down one thing you did really well, and one thing you could do better next time – and how.",
              vi: "Viết ra một điều em làm rất tốt, và một điều lần sau có thể làm tốt hơn – cùng cách cải thiện." }
          ], ideas: [10] },

          { h: { en: "Investigating how moisture (water) affects decay", vi: "Tìm hiểu độ ẩm (nước) ảnh hưởng thế nào đến sự phân huỷ" } },
          { key: { en: "Plan your own test of the hypothesis: ==moist bread decays more quickly than dry bread==.",
                   vi: "Tự lên kế hoạch kiểm tra giả thuyết: ==bánh mì ẩm phân huỷ nhanh hơn bánh mì khô==." }, ideas: [11] },
          { pts: [
            { en: "Use ideas from the temperature investigation.",
              vi: "Dùng ý tưởng từ thí nghiệm về nhiệt độ." },
            { en: "Decide which variable you will change, and how.",
              vi: "Quyết định biến nào em sẽ thay đổi, và thay đổi thế nào." },
            { en: "Decide which variable you will observe or measure, and how.",
              vi: "Quyết định biến nào em sẽ quan sát hoặc đo, và đo thế nào." },
            { en: "List the variables you will keep the same, and predict your results if the hypothesis is correct.",
              vi: "Liệt kê các biến em giữ nguyên, và dự đoán kết quả nếu giả thuyết đúng." },
            { en: "If you can, do the experiment, collect results and use them to make a conclusion.",
              vi: "Nếu được, hãy làm thí nghiệm, thu kết quả và dùng chúng để rút ra kết luận." }
          ], ideas: [11] }
        ]
      },

      // ======================= 7.4 Microorganisms in food webs =======================
      "7.4": {
        defs: {
          "dung": { en: "the solid waste (droppings) of animals", vi: "chất thải rắn (phân) của động vật" },
          "nutrients": { en: "substances that living things use to get energy or to help them grow", vi: "các chất sinh vật dùng để lấy năng lượng hoặc giúp chúng lớn lên" }
        },
        blocks: [
          { h: { en: "Roles of decomposers", vi: "Vai trò của sinh vật phân giải" } },
          { key: { en: "Decay can spoil food, but ==most of the time decay is useful==.",
                   vi: "Sự phân huỷ có thể làm hỏng thức ăn, nhưng ==phần lớn thời gian nó có ích==." }, ideas: [0] },
          { pts: [
            { en: "Nobody wants to eat a rotten apple: the microorganisms that made it decay have spoiled the food.",
              vi: "Không ai muốn ăn quả táo thối: vi sinh vật làm nó phân huỷ đã làm hỏng thức ăn." }
          ], ideas: [0] },
          { pts: [
            { en: "Microorganisms break down (decompose) dead bodies and animal waste.",
              vi: "Vi sinh vật phân huỷ xác chết và chất thải của động vật." },
            { en: "Almost all decomposers are microorganisms. ==Fungi and bacteria are the most important ones==.",
              vi: "Hầu hết sinh vật phân giải là vi sinh vật. ==Nấm và vi khuẩn là quan trọng nhất==." }
          ], ideas: [1] },
          { pts: [
            { en: "Without decomposers, dead plants, dead animals and animal **dung** would pile up everywhere.",
              vi: "Không có sinh vật phân giải, xác thực vật, xác động vật và **phân động vật (dung)** sẽ chất đống khắp nơi." },
            { en: "In the book's photo, a fungus is breaking down elephant dung.",
              vi: "Trong ảnh của sách, một loài nấm đang phân huỷ phân voi." }
          ], ideas: [2] },
          { pts: [
            { en: "An even more important reason: dead bodies and waste contain **nutrients** – substances that give energy or help growth.",
              vi: "Lí do còn quan trọng hơn: xác và chất thải chứa **chất dinh dưỡng (nutrients)** – những chất cho năng lượng hoặc giúp lớn lên." },
            { en: "When microorganisms decay organic matter, they ==return the nutrients to the soil==, and plants use them to grow.",
              vi: "Khi vi sinh vật phân huỷ chất hữu cơ, chúng ==trả chất dinh dưỡng về đất==, và cây dùng chúng để lớn lên." },
            { en: "That helps animals too, because there are more plants to eat.",
              vi: "Điều đó cũng giúp động vật, vì có nhiều cây hơn để ăn." }
          ], ideas: [3] },
          { fig: { svg: figCycle, caption: { en: "Decomposers return nutrients to the soil", vi: "Sinh vật phân giải trả chất dinh dưỡng về đất" } } },

          { h: { en: "Decomposing fruit", vi: "Trái cây bị phân huỷ" } },
          { key: { en: "Leave a piece of fruit uncovered in a warm place and ==watch the decomposers at work==.",
                   vi: "Để một miếng trái cây không đậy ở chỗ ấm và ==quan sát sinh vật phân giải làm việc==." }, ideas: [4] },
          { pts: [
            { en: "You need: a piece of fruit (such as a lemon or a strawberry), a plate or dish, and a pen to write on it.",
              vi: "Cần: một miếng trái cây (như chanh hoặc dâu tây), một cái đĩa và bút để viết lên đĩa." },
            { en: "1. Write your name on the dish and put the fruit on it. Do not cover the fruit.",
              vi: "1. Ghi tên em lên đĩa và đặt trái cây lên. Không đậy trái cây." },
            { en: "2. Leave it in the laboratory or another warm place.",
              vi: "2. Để nó trong phòng thí nghiệm hoặc một chỗ ấm khác." },
            { en: "3. Every two or three days, look at the fruit and photograph or draw it.",
              vi: "3. Cứ hai, ba ngày quan sát trái cây một lần và chụp ảnh hoặc vẽ lại." }
          ], ideas: [4] },
          { q: [
            { en: "What changes can you see in the fruit?", vi: "Em thấy trái cây thay đổi thế nào?" },
            { en: "Explain what happens to the fruit.", vi: "Giải thích điều gì xảy ra với trái cây." },
            { en: "The book shows some mouldy oranges. What sort of decomposers are growing on them?",
              vi: "Sách có ảnh mấy quả cam bị mốc. Loại sinh vật phân giải nào đang mọc trên chúng?" }
          ] },

          { h: { en: "Decomposers in food webs", vi: "Sinh vật phân giải trong lưới thức ăn" } },
          { key: { en: "Decomposers feed on dead organisms and waste, so ==energy is passed on to them too==.",
                   vi: "Sinh vật phân giải ăn xác sinh vật và chất thải, nên ==năng lượng cũng được truyền sang chúng==." }, ideas: [5] },
          { pts: [
            { en: "Decomposers feed on almost every organism after it dies, and on animal waste.",
              vi: "Sinh vật phân giải ăn hầu như mọi sinh vật sau khi nó chết, và ăn cả chất thải của động vật." },
            { en: "This is how decay microorganisms get their energy.",
              vi: "Đó là cách vi sinh vật gây phân huỷ lấy năng lượng." }
          ], ideas: [5] },
          { pts: [
            { en: "You can add decomposers to a food chain or web, with an arrow from every organism to them.",
              vi: "Có thể thêm sinh vật phân giải vào chuỗi hay lưới thức ăn, với mũi tên từ mọi sinh vật đến chúng." },
            { en: "We usually leave them out, because all those arrows ==make the diagram look very complicated==.",
              vi: "Người ta thường bỏ qua, vì tất cả các mũi tên đó ==làm sơ đồ trông rất rối==." }
          ], ideas: [6] },
          { fig: { svg: figWebDecomp, caption: { en: "A simple food web with decomposers added", vi: "Một lưới thức ăn đơn giản có thêm sinh vật phân giải" } } },
          { q: [
            { en: "Write a food chain of your own. Add decomposers to it.", vi: "Tự viết một chuỗi thức ăn. Thêm sinh vật phân giải vào đó." },
            { en: "Look at the food web above. Are decomposers producers or consumers? Explain your answer.",
              vi: "Nhìn lưới thức ăn ở trên. Sinh vật phân giải là sinh vật sản xuất hay sinh vật tiêu thụ? Giải thích." }
          ] },

          { h: { en: "Are all decomposers microorganisms?", vi: "Có phải mọi sinh vật phân giải đều là vi sinh vật?" } },
          { key: { en: "A toadstool is not a microorganism, but ==the hidden part of the fungus inside the log is breaking it down==.",
                   vi: "Nấm độc không phải vi sinh vật, nhưng ==phần nấm ẩn trong khúc gỗ đang phân huỷ nó==." }, ideas: [7] },
          { pts: [
            { en: "You can see toadstools easily without a microscope, so they are not microorganisms.",
              vi: "Em thấy nấm độc dễ dàng mà không cần kính hiển vi, nên chúng không phải vi sinh vật." },
            { en: "The part of the fungus you cannot see is inside the dead log, breaking the wood down.",
              vi: "Phần nấm em không nhìn thấy nằm bên trong khúc gỗ chết, đang phân huỷ gỗ." }
          ], ideas: [7] },
          { fig: { svg: figLog, photo: {"src": "img/s7/p7-log.webp", "w": 1000, "h": 508, "by": "Wilfredor", "lic": "CC0", "page": "https://commons.wikimedia.org/wiki/File:Pycnoporus_bracket_fungi_on_a_log_in_Jardim_Zoológico_de_Curitiba.jpg", "labels": [{"en": "fungus: easy to see", "vi": "nấm: dễ nhìn thấy", "at": [58, 40], "to": [40, 9]}, {"en": "dead log", "vi": "khúc gỗ chết", "at": [40, 70], "to": [26, 88]}]}, caption: { en: "Toadstools on a dead log", vi: "Nấm độc trên khúc gỗ chết" } } },
          { q: [
            { en: "Is this fungus a decomposer? Explain your answer.", vi: "Loài nấm này có phải sinh vật phân giải không? Giải thích." },
            { en: "Is this fungus a microorganism? Explain your answer.", vi: "Loài nấm này có phải vi sinh vật không? Giải thích." },
            { en: "A slug eats the fungus. Explain where the slug's energy originally came from.",
              vi: "Một con sên ăn nấm. Giải thích năng lượng con sên nhận được ban đầu đến từ đâu." },
            { en: "Draw a food chain that shows your answer to the slug question.", vi: "Vẽ chuỗi thức ăn thể hiện câu trả lời về con sên." },
            { en: "Apart from fungi, which other kinds of microorganism act as decomposers?", vi: "Ngoài nấm, còn loại vi sinh vật nào đóng vai trò sinh vật phân giải?" }
          ] },

          { h: { en: "Making a mind map", vi: "Vẽ sơ đồ tư duy" } },
          { key: { en: "A mind map ==links food webs, microorganisms and decay== into one picture.",
                   vi: "Sơ đồ tư duy ==nối lưới thức ăn, vi sinh vật và sự phân huỷ== thành một bức tranh." }, ideas: [7] },
          { pts: [
            { en: "On a large sheet of paper, make a mind map linking ideas about food webs, microorganisms and decay.",
              vi: "Trên một tờ giấy lớn, vẽ sơ đồ tư duy nối các ý về lưới thức ăn, vi sinh vật và sự phân huỷ." },
            { en: "Explain your mind map to a partner and listen to theirs. What is similar? What is different? Is one better – why?",
              vi: "Giải thích sơ đồ của em cho bạn và nghe bạn giải thích. Giống nhau ở đâu? Khác nhau ở đâu? Cái nào tốt hơn – vì sao?" }
          ], ideas: [7] },
          { q: [
            { en: "Which helps you more to understand this unit – making your own mind map, or looking at someone else's? Why?",
              vi: "Điều nào giúp em hiểu bài hơn – tự vẽ sơ đồ tư duy hay xem sơ đồ của người khác? Vì sao?" }
          ] },

          { h: { en: "Project: DDT and malaria", vi: "Dự án: DDT và bệnh sốt rét" } },
          { key: { en: "Malaria is caused by a microscopic protozoan. ==Killing mosquitoes with DDT saves lives but harms other animals==.",
                   vi: "Sốt rét do một động vật nguyên sinh cực nhỏ gây ra. ==Diệt muỗi bằng DDT cứu người nhưng hại động vật khác==." }, ideas: [8] },
          { pts: [
            { en: "Most microorganisms are harmless, but some cause disease – such as malaria, a serious disease.",
              vi: "Phần lớn vi sinh vật vô hại, nhưng một số gây bệnh – như sốt rét, một bệnh nguy hiểm." },
            { en: "Mosquitoes spread the malaria microorganism. Some countries kill them with a chemical, DDT, so fewer people get malaria.",
              vi: "Muỗi truyền vi sinh vật gây sốt rét. Một số nước diệt muỗi bằng hoá chất DDT, nhờ đó ít người mắc sốt rét hơn." },
            { en: "Unfortunately, DDT harms other animals as well as mosquitoes.",
              vi: "Đáng tiếc là DDT hại cả những động vật khác chứ không chỉ muỗi." }
          ], ideas: [8] },
          { pts: [
            { en: "WHO (World Health Organization): keep using DDT until better ways are found, to save thousands of lives.",
              vi: "WHO (Tổ chức Y tế Thế giới): tiếp tục dùng DDT đến khi có cách tốt hơn, để cứu hàng nghìn mạng người." },
            { en: "WWF (Worldwide Fund for Nature): stop using DDT as soon as possible, to protect the environment.",
              vi: "WWF (Quỹ Quốc tế Bảo vệ Thiên nhiên): ngừng dùng DDT càng sớm càng tốt, để bảo vệ môi trường." },
            { en: "In a group of three or four, act for the WHO or the WWF: build your case, then debate it.",
              vi: "Theo nhóm 3–4 bạn, đóng vai WHO hoặc WWF: chuẩn bị lập luận rồi tranh luận." },
            { en: "Online, ask who made each web page and whether it is unbiased, and use only the most relevant information.",
              vi: "Khi tìm trên mạng, hãy xem ai làm trang web và nó có khách quan không, và chỉ dùng thông tin liên quan nhất." }
          ], ideas: [8] },

          { h: { en: "DDT and food chains; DDT effects on animals", vi: "DDT và chuỗi thức ăn; tác hại của DDT với động vật" } },
          { key: { en: "DDT ==does not break down completely== in an animal's body, so it travels along food chains.",
                   vi: "DDT ==không bị phân huỷ hết== trong cơ thể con vật, nên nó đi theo chuỗi thức ăn." }, ideas: [9] },
          { pts: [
            { en: "An animal that eats another animal with DDT in its body eats the DDT too.",
              vi: "Con vật ăn một con vật khác có DDT trong cơ thể thì cũng ăn luôn cả DDT." },
            { en: "Animals that move take the DDT with them: it is in albatrosses on Midway Atoll, thousands of miles from any DDT use.",
              vi: "Con vật di chuyển mang DDT theo: người ta thấy DDT ở chim hải âu trên đảo san hô Midway, cách nơi dùng DDT hàng nghìn dặm." },
            { en: "DDT is very poisonous to fish and quite poisonous to frogs and other amphibians. Its effect on humans is not yet clear.",
              vi: "DDT rất độc với cá và khá độc với ếch cùng các loài lưỡng cư khác. Độ độc với người thì chưa rõ." }
          ], ideas: [9] },
          { fig: { svg: figDDT, caption: { en: "DDT passes along a food chain to birds of prey", vi: "DDT đi theo chuỗi thức ăn đến chim săn mồi" } } },

          { h: { en: "DDT and birds of prey; indoor residual spraying", vi: "DDT và chim săn mồi; phun tồn lưu trong nhà" } },
          { key: { en: "DDT makes birds of prey lay eggs with ==very thin shells== that break before the chicks hatch.",
                   vi: "DDT làm chim săn mồi đẻ trứng có ==vỏ rất mỏng==, vỡ trước khi chim non nở." }, ideas: [10] },
          { pts: [
            { en: "In the USA, numbers of bald eagles fell while DDT was used. DDT was banned there in 1972.",
              vi: "Ở Mỹ, số đại bàng đầu trắng giảm khi DDT được sử dụng. DDT bị cấm ở đó năm 1972." },
            { en: "Young birds per breeding area: about 1.26 (1966), lowest about 0.46 (1974), then up to about 1.12 (1981).",
              vi: "Số chim non mỗi khu sinh sản: khoảng 1,26 (1966), thấp nhất khoảng 0,46 (1974), rồi tăng lên khoảng 1,12 (1981)." }
          ], ideas: [10] },
          { fig: { svg: figGraph, caption: { en: "Average number of young birds per breeding area, 1966–1981", vi: "Số chim non trung bình mỗi khu sinh sản, 1966–1981" }, wide: true } },
          { pts: [
            { en: "Indoor residual spraying: DDT is sprayed on walls inside houses, sticks there and kills mosquitoes for up to 6 months.",
              vi: "Phun tồn lưu trong nhà: DDT được phun lên tường trong nhà, bám ở đó và diệt muỗi đến 6 tháng." },
            { en: "This needs ==much less DDT== than spraying outside.",
              vi: "Cách này cần ==ít DDT hơn nhiều== so với phun ngoài trời." }
          ], ideas: [10] },

          { h: { en: "Deaths from malaria; where malaria is present", vi: "Tử vong do sốt rét; nơi có sốt rét" } },
          { key: { en: "Malaria kills hundreds of thousands of people a year – ==more than two-thirds of them children under 5==.",
                   vi: "Sốt rét giết hàng trăm nghìn người mỗi năm – ==hơn hai phần ba là trẻ em dưới 5 tuổi==." }, ideas: [11] },
          { pts: [
            { en: "2015: 212 million people had malaria and 429 000 died. 2016: 216 million cases and 445 000 deaths.",
              vi: "Năm 2015: 212 triệu người mắc sốt rét và 429 000 người chết. Năm 2016: 216 triệu ca và 445 000 ca tử vong." },
            { en: "Malaria is found only where its mosquitoes live: in tropical or subtropical countries.",
              vi: "Sốt rét chỉ có ở nơi loài muỗi truyền bệnh sinh sống: các nước nhiệt đới hoặc cận nhiệt đới." },
            { en: "The book's map shows it in much of Africa, South and South-East Asia, and Central and South America.",
              vi: "Bản đồ trong sách cho thấy sốt rét có ở phần lớn châu Phi, Nam Á và Đông Nam Á, Trung và Nam Mỹ." },
            { en: "Global warming: as the Earth's mean temperature rises, these mosquitoes may move into new areas.",
              vi: "Trái Đất nóng lên: khi nhiệt độ trung bình tăng, loài muỗi này có thể lan tới vùng mới." }
          ], ideas: [11] },

          { h: { en: "Other ways of controlling malaria; DDT persistence and use", vi: "Các cách khác để kiểm soát sốt rét; DDT tồn lưu và nơi còn dùng" } },
          { key: { en: "Other methods help, but none is perfect – and DDT is persistent: ==it lasts a very long time==.",
                   vi: "Các cách khác có ích nhưng chưa hoàn hảo – còn DDT thì tồn lưu: ==nó tồn tại rất lâu==." }, ideas: [11] },
          { pts: [
            { en: "Other chemicals can kill mosquitoes, but most cost much more than DDT.",
              vi: "Các hoá chất khác cũng diệt được muỗi, nhưng hầu hết đắt hơn DDT nhiều." },
            { en: "Sleeping under a bed net lowers the risk of being bitten by a mosquito.",
              vi: "Ngủ trong màn giúp giảm nguy cơ bị muỗi đốt." },
            { en: "The best malaria vaccine so far needs four injections and only halves the risk of getting malaria.",
              vi: "Vắc-xin sốt rét tốt nhất hiện nay cần tiêm bốn mũi và chỉ giảm được một nửa nguy cơ mắc bệnh." },
            { en: "If DDT gets into a lake or river, ==over half of it is still there 150 years later==.",
              vi: "Nếu DDT lọt vào hồ hay sông, ==hơn một nửa vẫn còn ở đó sau 150 năm==." },
            { en: "DDT is completely banned in 34 countries, but many – including India and many African countries – still use it.",
              vi: "DDT bị cấm hoàn toàn ở 34 nước, nhưng nhiều nước – gồm Ấn Độ và nhiều nước châu Phi – vẫn dùng." }
          ], ideas: [11] }
        ]
      }
    }
  });
})();

// 🔭 Going further — "Did you know?" cards (one per point of each section's `extend`; BOOKPAGE_GUIDE.md)
(function (pg) {
  const s = pg.sections;
  s["7.1"].extend = [
    { src: 0, icon: "🦠", tag: { en: "Microbes", vi: "Vi sinh vật" },
      q: { en: "Why aren't viruses called microorganisms?", vi: "Vì sao virus không được gọi là vi sinh vật?" },
      a: { en: "Although they are even smaller than bacteria, viruses are ==not made of cells==, and they can only reproduce inside other living cells.",
           vi: "Dù còn nhỏ hơn vi khuẩn, virus ==không có cấu tạo tế bào==, và chỉ sinh sản được bên trong tế bào sống khác." } },
    { src: 1, icon: "🌿", tag: { en: "Cells", vi: "Tế bào" },
      q: { en: "What makes algae plant-like and protozoa animal-like?", vi: "Điều gì làm tảo giống thực vật, động vật nguyên sinh giống động vật?" },
      a: { en: "**Algae** cells have chloroplasts and photosynthesise. **Protozoa**, such as Paramecium, must eat ready-made food – ==just like animals==.",
           vi: "Tế bào tảo có lục lạp và quang hợp. Động vật nguyên sinh, như trùng giày, phải ăn thức ăn có sẵn – ==giống hệt động vật==." } },
    { src: 2, icon: "🍞", tag: { en: "Vietnam", vi: "Việt Nam" },
      q: { en: "Which useful microorganisms live in a Vietnamese kitchen?", vi: "Những vi sinh vật có ích nào sống trong bếp nhà em?" },
      a: { en: "**Yeast** makes bread rise and turns rice into rice wine. Lactic acid bacteria make ==yoghurt and pickled mustard greens==.",
           vi: "Nấm men làm bánh mì nở và biến gạo thành rượu. Vi khuẩn lactic làm ra ==sữa chua và dưa cải muối==." } },
    { src: 3, icon: "🦟", tag: { en: "Health", vi: "Sức khoẻ" },
      q: { en: "Which diseases do microorganisms cause?", vi: "Vi sinh vật gây ra những bệnh nào?" },
      a: { en: "Only a few cause disease: ==bacteria cause cholera and typhoid==, and a protozoan causes malaria, which mosquitoes spread.",
           vi: "Chỉ một số ít gây bệnh: ==vi khuẩn gây bệnh tả và thương hàn==, còn một động vật nguyên sinh gây sốt rét, do muỗi truyền." } },
    { src: 4, icon: "🧼", tag: { en: "Health", vi: "Sức khoẻ" },
      q: { en: "How do disease microorganisms spread – and how can we stop them?", vi: "Vi sinh vật gây bệnh lây thế nào – và ngăn chúng ra sao?" },
      a: { en: "By touch, through the air when people cough or sneeze, and into open cuts. Wash hands, use alcohol rub, cover coughs, wear a mask or gloves, avoid sick people and ==cover cuts with a clean bandage==.",
           vi: "Qua tiếp xúc, qua không khí khi ho hay hắt hơi, và qua vết thương hở. Rửa tay, dùng cồn sát khuẩn, che miệng khi ho, đeo khẩu trang hoặc găng tay, tránh người ốm và ==băng vết thương bằng băng sạch==." } },
    { src: 5, icon: "💉", tag: { en: "Health", vi: "Sức khoẻ" },
      q: { en: "How does a vaccine protect you?", vi: "Vắc-xin bảo vệ em thế nào?" },
      a: { en: "It holds dead or weakened microorganisms (or a part of them). White blood cells make ==antibodies== that fit only that kind. If the real one gets in later, antibodies come fast and destroy it: you are immune. A virus that changes its coat may beat an old vaccine.",
           vi: "Nó chứa vi sinh vật đã chết hoặc yếu (hoặc một phần của chúng). Bạch cầu tạo ==kháng thể== chỉ khớp với loại đó. Nếu mầm bệnh thật xâm nhập, kháng thể được tạo nhanh và tiêu diệt nó: em được miễn dịch. Virus đổi lớp vỏ có thể khiến vắc-xin cũ mất tác dụng." } },
    { src: 6, icon: "🌱", tag: { en: "Lab tip", vi: "Mẹo thí nghiệm" },
      q: { en: "Why wash your hands after handling soil?", vi: "Vì sao phải rửa tay sau khi cầm đất?" },
      a: { en: "Soil holds huge numbers of bacteria and fungi, and ==some of them cause disease==. Wash with soap, or wear gloves.",
           vi: "Đất chứa vô số vi khuẩn và nấm, và ==một số gây bệnh==. Hãy rửa tay bằng xà phòng hoặc đeo găng tay." } }
  ];
  s["7.2"].extend = [
    { src: 0, icon: "➡️", tag: { en: "Tip", vi: "Mẹo" },
      q: { en: "How should you read a food-chain arrow?", vi: "Nên đọc mũi tên trong chuỗi thức ăn thế nào?" },
      a: { en: "Read it as 'is eaten by': grass → goat means grass is eaten by the goat. ==Drawing the arrow backwards== is a very common mistake.",
           vi: "Đọc là “bị … ăn”: cỏ → dê nghĩa là cỏ bị dê ăn. ==Vẽ mũi tên ngược chiều== là lỗi rất hay gặp." } },
    { src: 1, icon: "🐷", tag: { en: "Diet", vi: "Thức ăn" },
      q: { en: "What is an animal that eats both plants and animals?", vi: "Con vật ăn cả thực vật lẫn động vật gọi là gì?" },
      a: { en: "An ==omnivore== – for example pigs, chickens and humans.",
           vi: "Động vật ==ăn tạp== – ví dụ lợn, gà và con người." } },
    { src: 2, icon: "🌾", tag: { en: "Vietnam", vi: "Việt Nam" },
      q: { en: "What food chains can you find in Vietnam?", vi: "Ở Việt Nam có những chuỗi thức ăn nào?" },
      a: { en: "Rice field: ==rice → rat → snake → owl==. Mangrove forest: mangrove leaves → crab → egret.",
           vi: "Ruộng lúa: ==lúa → chuột → rắn → cú==. Rừng ngập mặn: lá đước → cua → cò." } },
    { src: 3, icon: "🦐", tag: { en: "Water", vi: "Dưới nước" },
      q: { en: "Who are the producers in a pond?", vi: "Ai là sinh vật sản xuất trong ao?" },
      a: { en: "==Algae==: they photosynthesise like plants and are food for shrimps and small fish.",
           vi: "==Tảo==: chúng quang hợp như thực vật và là thức ăn cho tôm và cá nhỏ." } },
    { src: 4, icon: "🥇", tag: { en: "Levels", vi: "Bậc" },
      q: { en: "What are primary, secondary and tertiary consumers?", vi: "Sinh vật tiêu thụ bậc 1, bậc 2, bậc 3 là gì?" },
      a: { en: "A primary consumer eats producers – it is a **herbivore**. A secondary consumer eats primary consumers; a tertiary consumer eats ==secondary consumers==.",
           vi: "Sinh vật tiêu thụ bậc 1 ăn sinh vật sản xuất – đó là động vật ăn thực vật. Bậc 2 ăn sinh vật tiêu thụ bậc 1; bậc 3 ăn ==sinh vật tiêu thụ bậc 2==." } },
    { src: 5, icon: "🕸️", tag: { en: "Webs", vi: "Lưới" },
      q: { en: "How does a food chain turn into a food web?", vi: "Chuỗi thức ăn biến thành lưới thức ăn thế nào?" },
      a: { en: "Add an organism that eats – or is eaten by – several species: it links the chains. The arrows still show energy moving ==from the eaten to the eater==.",
           vi: "Thêm một sinh vật ăn – hoặc bị – nhiều loài ăn: nó nối các chuỗi lại. Mũi tên vẫn chỉ năng lượng đi ==từ con bị ăn sang con ăn==." } },
    { src: 6, icon: "🔺", tag: { en: "Numbers", vi: "Số lượng" },
      q: { en: "What is a pyramid of numbers?", vi: "Tháp số lượng là gì?" },
      a: { en: "Each stage of a chain is a bar as wide as its number of organisms, with the producer at the bottom. Bars usually get narrower upwards, but one big tree can feed thousands of insects, so ==some pyramids look odd==.",
           vi: "Mỗi bậc của chuỗi là một thanh rộng theo số cá thể, sinh vật sản xuất ở dưới cùng. Thường thanh hẹp dần lên trên, nhưng một cây to nuôi được hàng nghìn côn trùng, nên ==có tháp hình dạng lạ==." } },
    { src: 7, icon: "🔥", tag: { en: "Energy", vi: "Năng lượng" },
      q: { en: "Does all the energy pass to the next stage?", vi: "Toàn bộ năng lượng có truyền sang bậc sau không?" },
      a: { en: "No – ==most of it never gets there==. Organisms use it for respiration (moving, keeping warm) and it escapes as heat; some stays in waste, faeces or parts not eaten.",
           vi: "Không – ==phần lớn không tới được==. Sinh vật dùng nó để hô hấp (vận động, giữ ấm) và nó thoát ra dưới dạng nhiệt; một phần nằm trong chất thải, phân hoặc phần không bị ăn." } },
    { src: 8, icon: "🟩", tag: { en: "Fieldwork", vi: "Thực địa" },
      q: { en: "How can you count the plants in a huge field?", vi: "Làm sao đếm cây trên một cánh đồng rộng?" },
      a: { en: "Put a 1 m² square frame (a ==quadrat==) down at random many times and count the plants inside. Find the average per 1 m², then multiply by the field's area in m².",
           vi: "Đặt ngẫu nhiên khung vuông 1 m² (==ô mẫu==) ở nhiều chỗ và đếm số cây bên trong. Tính trung bình mỗi 1 m², rồi nhân với diện tích cánh đồng (m²)." } },
    { src: 9, icon: "⚖️", tag: { en: "Balance", vi: "Cân bằng" },
      q: { en: "What happens if one species in a food web declines?", vi: "Điều gì xảy ra nếu một loài trong lưới thức ăn giảm đi?" },
      a: { en: "Its predators run short of food and decline too – fastest if they eat only that food; animals that eat many things can switch. ==More food means more eaters; more predators mean fewer prey==.",
           vi: "Kẻ săn mồi của nó thiếu thức ăn và cũng giảm – nhanh nhất nếu chỉ ăn loại đó; con ăn nhiều thứ có thể đổi món. ==Nhiều thức ăn thì nhiều con ăn; nhiều kẻ săn mồi thì ít con mồi==." } },
    { src: 10, icon: "🪜", tag: { en: "Energy", vi: "Năng lượng" },
      q: { en: "What is a trophic level?", vi: "Bậc dinh dưỡng là gì?" },
      a: { en: "Each feeding step of a chain: producers are level 1, herbivores level 2, the carnivores that eat them level 3… Energy shrinks at each level, e.g. ==10 000 kJ → about 1000 kJ → about 100 kJ==.",
           vi: "Mỗi bước ăn trong chuỗi: sinh vật sản xuất ở bậc 1, động vật ăn thực vật bậc 2, động vật ăn thịt ăn chúng bậc 3… Năng lượng giảm dần mỗi bậc, ví dụ ==10 000 kJ → khoảng 1000 kJ → khoảng 100 kJ==." } },
    { src: 11, icon: "🐟", tag: { en: "Fieldwork", vi: "Thực địa" },
      q: { en: "Why are pond animals harder to count than plants?", vi: "Vì sao động vật trong ao khó đếm hơn thực vật?" },
      a: { en: "Fish keep swimming, hide in water plants or mud, and the water may be murky – so some are counted twice or missed. Scientists ==net a sample and estimate==.",
           vi: "Cá luôn bơi, trốn trong rong hay bùn, và nước có thể đục – nên có con bị đếm hai lần hoặc bị sót. Các nhà khoa học ==vớt một mẫu bằng vợt rồi ước tính==." } }
  ];
  s["7.3"].extend = [
    { src: 0, icon: "🌡️", tag: { en: "Results", vi: "Kết quả" },
      q: { en: "Which bread usually goes mouldy first?", vi: "Miếng bánh nào thường mốc trước?" },
      a: { en: "The one in the ==warm place==: microorganisms grow faster when it is warm. A refrigerator only slows them down – it does not kill them.",
           vi: "Miếng ở ==chỗ ấm==: vi sinh vật phát triển nhanh hơn khi ấm. Tủ lạnh chỉ làm chúng chậm lại – không giết được chúng." } },
    { src: 1, icon: "⚫", tag: { en: "Fungi", vi: "Nấm" },
      q: { en: "Where does bread mould come from?", vi: "Mốc bánh mì từ đâu ra?" },
      a: { en: "From tiny ==spores== floating in the air. The little black dots on bread **mould** contain spores.",
           vi: "Từ những ==bào tử== nhỏ li ti bay trong không khí. Các chấm đen nhỏ trên mốc bánh mì chứa bào tử." } },
    { src: 2, icon: "🌫️", tag: { en: "Vietnam", vi: "Việt Nam" },
      q: { en: "Why does everything go mouldy in the humid spring season?", vi: "Vì sao mùa nồm cái gì cũng dễ mốc?" },
      a: { en: "In northern Vietnam, about February–April is both damp and warm, so clothes, bread and walls go mouldy easily. ==Drying, salting or chilling== food makes it last longer.",
           vi: "Ở miền Bắc, khoảng tháng Hai đến tháng Tư vừa ẩm vừa ấm, nên quần áo, bánh mì, tường nhà dễ mốc. ==Phơi khô, ướp muối hoặc làm lạnh== giúp thức ăn để lâu hơn." } },
    { src: 3, icon: "⚠️", tag: { en: "Health", vi: "Sức khoẻ" },
      q: { en: "Can you cut off the mouldy part and eat the rest?", vi: "Cắt bỏ phần mốc rồi ăn phần còn lại được không?" },
      a: { en: "No – the ==fungal threads may have spread deep inside== the bread, and some moulds make poisons.",
           vi: "Không – ==sợi nấm có thể đã lan sâu vào bên trong== bánh, và một số loại mốc tạo ra chất độc." } },
    { src: 4, icon: "🧊", tag: { en: "Temperature", vi: "Nhiệt độ" },
      q: { en: "How does temperature change how fast bacteria grow?", vi: "Nhiệt độ ảnh hưởng thế nào đến tốc độ sinh sản của vi khuẩn?" },
      a: { en: "Many disease bacteria reproduce fastest near body temperature, about 37 °C. At 4 °C (a fridge) they are very slow, frozen they almost stop, and ==at 100 °C most are killed==.",
           vi: "Nhiều vi khuẩn gây bệnh sinh sản nhanh nhất ở gần thân nhiệt, khoảng 37 °C. Ở 4 °C (tủ lạnh) chúng rất chậm, khi đông đá gần như ngừng, và ==ở 100 °C phần lớn bị chết==." } }
  ];
  s["7.4"].extend = [
    { src: 0, icon: "🍽️", tag: { en: "Food webs", vi: "Lưới thức ăn" },
      q: { en: "Are decomposers producers or consumers?", vi: "Sinh vật phân giải là sinh vật sản xuất hay tiêu thụ?" },
      a: { en: "==Consumers==: they cannot make food from light, so they feed on the ready-made organic matter in dead bodies and waste.",
           vi: "==Sinh vật tiêu thụ==: chúng không tự tạo thức ăn từ ánh sáng, nên ăn chất hữu cơ có sẵn trong xác chết và chất thải." } },
    { src: 1, icon: "🥬", tag: { en: "Vietnam", vi: "Việt Nam" },
      q: { en: "What happens in a compost heap?", vi: "Điều gì xảy ra trong đống ủ phân?" },
      a: { en: "Many Vietnamese families compost vegetable peel and fallen leaves: microorganisms break them down into **nutrients** for plants.",
           vi: "Nhiều gia đình Việt Nam ủ vỏ rau, lá rụng làm phân: vi sinh vật phân huỷ chúng thành ==chất dinh dưỡng cho cây==." } },
    { src: 2, icon: "🥛", tag: { en: "Food", vi: "Thực phẩm" },
      q: { en: "How do bacteria make yoghurt sour?", vi: "Vi khuẩn làm sữa chua chua bằng cách nào?" },
      a: { en: "Lactic acid bacteria turn the sugar in milk into acid. The acid ==lowers the pH== and gives yoghurt its sour taste.",
           vi: "Vi khuẩn lactic biến đường trong sữa thành axit. Axit ==làm giảm pH== và tạo vị chua cho sữa chua." } },
    { src: 3, icon: "🦅", tag: { en: "Pollution", vi: "Ô nhiễm" },
      q: { en: "Why do birds of prey end up with the most DDT?", vi: "Vì sao chim săn mồi bị nhiễm nhiều DDT nhất?" },
      a: { en: "Each one eats a great many prey, so DDT ==builds up most at the end of a food chain==. This is called biomagnification.",
           vi: "Mỗi con ăn rất nhiều con mồi, nên DDT ==tích tụ nhiều nhất ở cuối chuỗi thức ăn==. Hiện tượng này gọi là khuếch đại sinh học." } },
    { src: 4, icon: "♨️", tag: { en: "Compost", vi: "Ủ phân" },
      q: { en: "Why does a compost heap feel warm?", vi: "Vì sao đống ủ phân sờ thấy ấm?" },
      a: { en: "Decomposers respire like all living things: they give out carbon dioxide and ==release heat==, so the heap warms up and may steam in the morning.",
           vi: "Sinh vật phân giải hô hấp như mọi sinh vật: thải khí carbon dioxide và ==toả nhiệt==, nên đống ủ ấm lên và có thể bốc hơi vào buổi sáng." } },
    { src: 5, icon: "🏚️", tag: { en: "Balance", vi: "Cân bằng" },
      q: { en: "Are decomposers good or bad for us?", vi: "Sinh vật phân giải có lợi hay có hại cho ta?" },
      a: { en: "Mostly good: they return nutrients to the soil, make compost and clear away dead things and waste. But they also ==make food rot== and decay the wood of houses, furniture and boats.",
           vi: "Phần lớn có lợi: trả chất dinh dưỡng về đất, tạo phân ủ và dọn sạch xác chết, chất thải. Nhưng chúng cũng ==làm thức ăn thối hỏng== và mục gỗ nhà cửa, đồ đạc, thuyền bè." } }
  ];
})((window.GAME_PAGE || []).find(function (p) { return p.book === "s7" && p.unit === 7; }));

// 📖 Book pages — Unit 1 Respiration (Science 8). Format: BOOKPAGE_GUIDE.md
// Our own wording of Learner's Book pages 8–39; diagrams drawn for this game after the book's labelled diagrams.
(function () {
  // ---------- small SVG helpers (plain shapes; every label is <text data-vi>) ----------
  var INK = "stroke=\"currentColor\"";
  function svg(vb, body) {
    return "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"" + vb + "\" font-family=\"sans-serif\" font-size=\"10\">" + body + "</svg>";
  }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  // text; "|" in en and vi starts a new line (one <text> per line, each with its own data-vi)
  function T(x, y, en, vi, anchor, extra) {
    var e = String(en).split("|"), v = String(vi).split("|"), s = "";
    e.forEach(function (line, i) {
      s += "<text x=\"" + x + "\" y=\"" + (y + i * 11) + "\" text-anchor=\"" + (anchor || "start") + "\" fill=\"currentColor\"" + (extra || "") +
        " data-vi=\"" + esc(v[i] != null ? v[i] : v[v.length - 1]) + "\">" + esc(line) + "</text>";
    });
    return s;
  }
  // leader line from a part (x1,y1) to a label at (x2,y2); a = start | end | above | below
  function lab(x1, y1, x2, y2, en, vi, a) {
    var tx = x2, ty = y2 + 3.5, anchor = a || "start";
    if (anchor === "start") tx = x2 + 3;
    if (anchor === "end") tx = x2 - 3;
    if (anchor === "above") { anchor = "middle"; ty = y2 - 3 - (String(en).split("|").length - 1) * 11; }
    if (anchor === "below") { anchor = "middle"; ty = y2 + 11; }
    return "<line x1=\"" + x1 + "\" y1=\"" + y1 + "\" x2=\"" + x2 + "\" y2=\"" + y2 + "\" " + INK + " stroke-width=\"0.7\"/>" + T(tx, ty, en, vi, anchor);
  }
  function ln(x1, y1, x2, y2, col, w, extra) {
    return "<line x1=\"" + x1 + "\" y1=\"" + y1 + "\" x2=\"" + x2 + "\" y2=\"" + y2 + "\" stroke=\"" + (col || "currentColor") + "\" stroke-width=\"" + (w || 1) + "\"" + (extra || "") + "/>";
  }
  function st(sw, extra) {
    extra = extra || "";
    return (/\sstroke=/.test(extra) ? "" : " " + INK) + (/\sstroke-width=/.test(extra) ? "" : " stroke-width=\"" + sw + "\"") + extra;
  }
  function circ(cx, cy, r, fill, extra) {
    return "<circle cx=\"" + cx + "\" cy=\"" + cy + "\" r=\"" + r + "\" fill=\"" + fill + "\"" + st(0.6, extra) + "/>";
  }
  function ell(cx, cy, rx, ry, fill, extra) {
    return "<ellipse cx=\"" + cx + "\" cy=\"" + cy + "\" rx=\"" + rx + "\" ry=\"" + ry + "\" fill=\"" + fill + "\"" + st(0.6, extra) + "/>";
  }
  function path(d, fill, extra) {
    return "<path d=\"" + d + "\" fill=\"" + (fill || "none") + "\"" + st(0.8, extra) + "/>";
  }
  function rect(x, y, w, h, fill, extra) {
    return "<rect x=\"" + x + "\" y=\"" + y + "\" width=\"" + w + "\" height=\"" + h + "\" fill=\"" + fill + "\"" + st(0.7, extra) + "/>";
  }
  // an arrow from (x1,y1) to (x2,y2) with a filled head
  function arr(x1, y1, x2, y2, col, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 7, s = 3.6;
    var bx = x2 - L * Math.cos(a), by = y2 - L * Math.sin(a);
    var p = [x2, y2, bx + s * Math.sin(a), by - s * Math.cos(a), bx - s * Math.sin(a), by + s * Math.cos(a)].map(function (n) { return Math.round(n * 10) / 10; });
    return ln(x1, y1, Math.round(bx * 10) / 10, Math.round(by * 10) / 10, col, w || 1.6) +
      "<polygon points=\"" + p[0] + "," + p[1] + " " + p[2] + "," + p[3] + " " + p[4] + "," + p[5] + "\" fill=\"" + col + "\"/>";
  }
  function r1(n) { return Math.round(n * 10) / 10; }
  var LUNG = "#f4cdd4", AIR = "#cfe6f5", RIB = "#f3a25a", RBCC = "#d9363e", PLASMA = "#fbf1c8", BLUE = "#1f78c8", RED = "#d23a2f", NUC = "#6b3fa0";

  // a chain of ribs (white bones) and intercostal muscles (orange) along the points
  function ribChain(pts) {
    var s = "";
    for (var i = 0; i < pts.length - 1; i++) s += ln(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], RIB, 4.2);
    pts.forEach(function (p) { s += ell(p[0], p[1], 2.6, 3.4, "#ffffff"); });
    return s;
  }

  // ---------- 1.1 the human respiratory system (after the diagram on p. 9) ----------
  var figSystem = (function () {
    var s = "";
    // body outline
    s += path("M 285 112 C 262 112 256 98 258 84 L 250 76 L 257 70 C 252 40 270 16 300 16 C 330 16 348 38 346 66 C 345 86 336 100 322 108 L 324 136 C 360 140 404 150 414 170 L 414 350 M 285 112 L 285 136 C 240 140 200 152 190 172 L 190 350", "none", " stroke-width=\"1\"");
    // lungs
    s += path("M 290 196 C 290 186 282 182 270 184 C 236 190 212 236 210 300 C 210 322 222 330 240 326 C 262 322 286 316 292 310 Z", LUNG);
    s += path("M 298 196 C 298 186 306 182 318 184 C 352 190 376 236 378 300 C 378 322 366 330 348 326 C 326 322 302 316 296 310 Z", LUNG);
    // air sacs over the right-hand lung (seen from inside)
    for (var i = 0; i < 46; i++) {
      var a = i * 2.39996, rr = 34 * Math.sqrt((i + 0.5) / 46);
      s += circ(r1(338 + rr * Math.cos(a)), r1(262 + 1.6 * rr * Math.sin(a)), 3.2, "#ffffff", " stroke-width=\"0.4\"");
    }
    // nose and mouth airway, larynx, trachea with rings
    s += path("M 256 72 C 270 70 286 72 290 84 L 292 110", "none", " stroke=\"" + AIR + "\" stroke-width=\"6\"");
    s += path("M 262 90 C 274 88 284 90 291 96", "none", " stroke=\"" + AIR + "\" stroke-width=\"5\"");
    s += rect(286, 108, 14, 14, "#f2c6a0", " rx=\"4\"");
    s += rect(289, 122, 8, 76, AIR);
    for (var y = 126; y < 196; y += 6) s += ln(289, y, 297, y, "currentColor", 0.7);
    // bronchi and bronchioles
    s += path("M 291 198 L 262 222 M 295 198 L 324 222", "none", " stroke=\"" + AIR + "\" stroke-width=\"6\"");
    s += path("M 262 222 L 246 246 M 262 222 L 268 252 M 246 246 L 232 262 M 246 246 L 248 270 M 268 252 L 262 278", "none", " stroke=\"" + AIR + "\" stroke-width=\"3\"");
    [[232, 262], [248, 270], [262, 278]].forEach(function (p) {
      s += circ(p[0] - 3, p[1] + 2, 2.6, "#ffffff", " stroke-width=\"0.5\"") + circ(p[0] + 2, p[1] + 4, 2.6, "#ffffff", " stroke-width=\"0.5\"") + circ(p[0], p[1] - 1, 2.6, "#ffffff", " stroke-width=\"0.5\"");
    });
    // ribs and intercostal muscles; diaphragm
    var L = [], R = [];
    for (var k = 0; k < 11; k++) { var yy = 190 + k * 13; L.push([201 - 4 * Math.sin(k / 10 * Math.PI), yy]); R.push([387 + 4 * Math.sin(k / 10 * Math.PI), yy]); }
    s += ribChain(L.map(function (p) { return [r1(p[0]), p[1]]; })) + ribChain(R.map(function (p) { return [r1(p[0]), p[1]]; }));
    s += path("M 200 334 Q 294 296 388 334", "none", " stroke=\"#c0605a\" stroke-width=\"4\"");
    // labels (the book's order, top to bottom)
    s += lab(256, 72, 178, 52, "entrance to nose", "lối vào mũi", "end");
    s += lab(262, 90, 178, 74, "entrance to mouth", "lối vào miệng", "end");
    s += lab(287, 114, 178, 98, "voicebox (larynx)", "thanh quản (larynx)", "end");
    s += lab(289, 140, 178, 122, "windpipe (trachea)", "khí quản (trachea)", "end");
    s += lab(289, 168, 178, 146, "rings of cartilage", "các vòng sụn", "end");
    s += lab(232, 206, 178, 176, "lung", "phổi", "end");
    s += lab(274, 212, 178, 200, "bronchus (plural: bronchi)", "phế quản (bronchus, số nhiều: bronchi)", "end");
    s += lab(256, 260, 178, 224, "bronchiole", "tiểu phế quản", "end");
    s += lab(230, 264, 178, 248, "air sacs", "túi khí", "end");
    s += lab(199, 255, 178, 272, "rib bone", "xương sườn", "end");
    s += lab(198, 289, 178, 296, "muscles between ribs|(intercostal muscles)", "cơ giữa các xương sườn|(cơ liên sườn)", "end");
    s += lab(232, 322, 178, 334, "diaphragm", "cơ hoành", "end");
    return svg("0 0 430 356", s);
  })();

  // ---------- 1.2 ----------
  // Getting started: particles in three states, not named (the question asks which one is a gas)
  var figParticles = (function () {
    var s = "", i, j;
    for (i = 0; i < 6; i++) for (j = 0; j < 5; j++) s += circ(20 + i * 12, 30 + j * 12, 5.8, "#4a63c9");
    var B = [[136, 66], [148, 62], [160, 66], [172, 62], [184, 68], [142, 77], [154, 74], [166, 77], [178, 79], [190, 77], [136, 88], [148, 87], [160, 88], [172, 90], [184, 89], [196, 88], [148, 99], [160, 100], [172, 101], [184, 100]];
    B.forEach(function (p) { s += circ(p[0], p[1], 5.8, "#4a63c9"); });
    var C = [[250, 32], [300, 26], [334, 48], [272, 58], [318, 76], [246, 84], [290, 92], [338, 104], [262, 110], [306, 112]];
    var D = [[8, 4], [-6, 8], [6, -8], [-8, -4], [8, 6], [4, -9], [-8, 6], [7, 7], [-7, -6], [9, -2]];
    C.forEach(function (p, k) { s += circ(p[0], p[1], 5.8, "#4a63c9") + arr(p[0] + D[k][0] * 0.9, p[1] + D[k][1] * 0.9, p[0] + D[k][0] * 2.2, p[1] + D[k][1] * 2.2, "#2f9b4a", 1); });
    s += T(10, 16, "A", "A", "start", " font-weight=\"bold\"") + T(128, 16, "B", "B", "start", " font-weight=\"bold\"") + T(236, 16, "C", "C", "start", " font-weight=\"bold\"");
    return svg("0 0 360 126", s);
  })();

  // the structure of an air sac (after the diagram on p. 13)
  var SAC = { cx: 220, cy: 150, r: 74, R: 87 };
  function onRing(r, deg) { var a = deg * Math.PI / 180; return [r1(SAC.cx + r * Math.cos(a)), r1(SAC.cy + r * Math.sin(a))]; }
  function sacAndCapillary(gap) {
    var s = "", p1 = onRing(SAC.R, 200), p2 = onRing(SAC.R, 340);
    var cap = "M 20 78 C 80 78 118 90 " + p1[0] + " " + p1[1] + " A " + SAC.R + " " + SAC.R + " 0 1 0 " + p2[0] + " " + p2[1] + " C 322 90 360 78 420 78";
    s += "<path d=\"" + cap + "\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"22\"/>";
    s += "<path d=\"" + cap + "\" fill=\"none\" stroke=\"" + PLASMA + "\" stroke-width=\"19.4\"/>";
    // the air sac: a thin wall, opening into a tube at the top
    var q1 = onRing(SAC.r, 258), q2 = onRing(SAC.r, 282);
    var sac = "M " + q1[0] + " 14 L " + q1[0] + " " + q1[1] + " A " + SAC.r + " " + SAC.r + " 0 1 0 " + q2[0] + " " + q2[1] + " L " + q2[0] + " 14";
    s += "<path d=\"" + sac + "\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/>";
    s += "<path d=\"" + sac + "\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"1.2\"/>";
    // red blood cells along the capillary
    [195, 168, 141, 114, 87, 60, 33, 6, -14].forEach(function (d) {
      var p = onRing(SAC.R, d);
      s += ell(p[0], p[1], 6.5, 4.6, RBCC, " transform=\"rotate(" + (d + 90) + " " + p[0] + " " + p[1] + ")\"") ;
    });
    s += ell(60, 79, 6.5, 4.6, RBCC) + ell(382, 79, 6.5, 4.6, RBCC);
    return s;
  }
  var figAirSac = (function () {
    var s = sacAndCapillary();
    s += arr(213, 6, 213, 46, BLUE, 1.6) + arr(227, 46, 227, 6, BLUE, 1.6);
    s += T(200, 20, "air moving in", "không khí đi vào", "end") + T(240, 20, "air moving out", "không khí đi ra", "start");
    s += arr(30, 66, 70, 66, RED, 1.4) + T(20, 50, "blood flowing|from the heart", "máu chảy|từ tim đến", "start");
    s += arr(372, 66, 412, 66, RED, 1.4) + T(424, 44, "blood flowing|towards the heart", "máu chảy|về tim", "end");
    s += arr(198, 250, 242, 250, RED, 1.4);
    var o = onRing(SAC.R - 7, 22), c = onRing(SAC.R - 7, 48);
    s += arr(246, 152, o[0], o[1], BLUE, 1.6) + T(250, 118, "diffusion|of oxygen", "khuếch tán|oxygen", "middle");
    s += arr(c[0], c[1], 238, 186, BLUE, 1.6) + T(206, 186, "diffusion of|carbon dioxide", "khuếch tán|carbon dioxide", "middle");
    var w = onRing(SAC.r, 165), cw = onRing(SAC.R + 10, 172), rb = onRing(SAC.R, 141), pl = onRing(SAC.R + 4, 127);
    s += lab(178, 132, 104, 112, "air inside sac", "không khí trong túi", "end");
    s += lab(w[0], w[1], 104, 136, "thin wall of air sac", "thành mỏng của túi khí", "end");
    s += lab(cw[0], cw[1], 104, 160, "thin wall of|blood capillary", "thành mỏng của|mao mạch máu", "end");
    s += lab(rb[0], rb[1], 104, 196, "red blood cell", "hồng cầu", "end");
    s += lab(pl[0], pl[1], 104, 222, "blood plasma", "huyết tương", "end");
    return svg("0 0 440 262", s);
  })();

  // Think like a scientist: holes in agar jelly (p. 15)
  var figAgar = (function () {
    var s = "";
    function dish(cx, n, hr, rmax) {
      var t = circ(cx, 82, 64, "#e9e2c4") + circ(cx, 82, 58, "#f6f0d6");
      for (var k = 0; k < n; k++) {
        var a = k * 2.39996, rr = rmax * Math.sqrt((k + 0.5) / n);
        t += circ(r1(cx + rr * Math.cos(a)), r1(82 + rr * Math.sin(a)), hr, "#6a4fc4");
      }
      return t;
    }
    s += dish(90, 8, 7, 42) + dish(290, 32, 3.5, 47);
    s += T(90, 166, "8 holes, 10 mm across", "8 lỗ, đường kính 10 mm", "middle") + T(290, 166, "32 holes, 5 mm across", "32 lỗ, đường kính 5 mm", "middle");
    s += lab(140, 120, 190, 132, "agar jelly", "thạch agar", "below");
    s += ln(240, 120, 190, 132, "currentColor", 0.7);
    s += lab(90, 82, 190, 30, "coloured dye|in each hole", "thuốc nhuộm màu|trong mỗi lỗ", "above");
    s += ln(271, 72, 190, 30, "currentColor", 0.7);
    return svg("0 0 380 178", s);
  })();

  // Think like a scientist: limewater apparatus (p. 16)
  var figLime = (function () {
    var s = "";
    function tube(x, longIn) {
      var t = path("M " + x + " 96 L " + x + " 214 A 17 17 0 0 0 " + (x + 34) + " 214 L " + (x + 34) + " 96", "#ffffff", " fill-opacity=\"0.5\"");
      t += path("M " + (x + 0.5) + " 170 L " + (x + 0.5) + " 214 A 16.5 16.5 0 0 0 " + (x + 33.5) + " 214 L " + (x + 33.5) + " 170 Z", "#d6ecf8", " stroke=\"none\"");
      t += ln(x, 170, x + 34, 170, "#7fb6d8", 1);
      t += rect(x - 3, 82, 40, 24, "#d9935a", " rx=\"3\"");
      return t;
    }
    s += tube(80, true) + tube(220, false);
    // glass tubing (the book's drawing): a T-piece from the rubber tubing to both tubes
    var G = "#5a7d99";
    s += path("M 90 222 L 90 60 L 230 60 L 230 140", "none", " stroke=\"" + G + "\" stroke-width=\"2.2\"");
    s += path("M 106 140 L 106 66", "none", " stroke=\"" + G + "\" stroke-width=\"2.2\"");
    s += path("M 244 222 L 244 66", "none", " stroke=\"" + G + "\" stroke-width=\"2.2\"");
    s += path("M 160 60 L 160 36 C 160 22 176 18 196 18 L 300 18", "none", " stroke=\"#c98a5a\" stroke-width=\"5\"");
    s += T(97, 244, "A", "A", "middle", " font-weight=\"bold\"") + T(237, 244, "B", "B", "middle", " font-weight=\"bold\"");
    s += lab(290, 18, 300, 30, "rubber tubing", "ống cao su", "start");
    s += lab(244, 70, 300, 62, "glass tubing", "ống thủy tinh", "start");
    s += lab(255, 96, 300, 94, "rubber bung", "nút cao su", "start");
    s += lab(254, 130, 300, 130, "test tube", "ống nghiệm", "start");
    s += lab(250, 196, 300, 190, "limewater", "nước vôi trong", "start");
    return svg("0 0 380 254", s);
  })();

  // ---------- 1.3 ----------
  // measuring the air you breathe out (p. 20)
  var figBottle = (function () {
    var s = "";
    s += path("M 40 120 Q 40 196 150 196 Q 260 196 260 120 Z", "#ffffff", " fill-opacity=\"0.3\"");
    s += path("M 46 138 Q 60 192 150 192 Q 240 192 254 138 Z", "#d6ecf8", " stroke=\"none\"");
    s += ln(46, 138, 254, 138, "#7fb6d8", 1);
    // the upside-down bottle, full of water, with a scale
    s += path("M 120 186 L 120 176 C 120 168 108 160 108 150 L 108 26 Q 108 16 120 16 L 180 16 Q 192 16 192 26 L 192 150 C 192 160 180 168 180 176 L 180 186 Z", "#d6ecf8", " fill-opacity=\"0.8\"");
    for (var y = 30; y <= 150; y += 12) s += ln(108, y, y % 24 === 6 ? 120 : 116, y, "currentColor", 0.7);
    s += path("M 6 70 C 24 70 30 100 44 120 C 70 158 120 196 146 190 L 146 170", "none", " stroke=\"#9aa4ad\" stroke-width=\"4\"");
    s += lab(186, 60, 230, 48, "plastic bottle,|marked with a scale", "chai nhựa|có vạch thang đo", "start");
    s += lab(232, 160, 268, 150, "water", "nước", "start");
    s += lab(252, 176, 268, 182, "big bowl", "chậu to", "start");
    s += lab(24, 80, 40, 40, "bendy tubing", "ống mềm", "above");
    return svg("0 0 340 204", s);
  })();

  // breathing in and breathing out (after the diagrams on p. 22)
  function breath(inn) {
    var s = "", k, L = [], R = [];
    for (k = 0; k < 11; k++) {
      var t = k / 10, bulge = (inn ? 22 : 14) * Math.sin(t * Math.PI * 0.9 + 0.2);
      var yy = (inn ? 52 : 60) + t * (inn ? 148 : 140);
      L.push([r1(70 - bulge), r1(yy)]); R.push([r1(250 + bulge), r1(yy)]);
    }
    var d = inn ? "M " + L[10][0] + " " + L[10][1] + " Q 160 192 " + R[10][0] + " " + R[10][1] : "M " + L[10][0] + " " + L[10][1] + " Q 160 128 " + R[10][0] + " " + R[10][1];
    var bot = inn ? 186 : 166;
    s += path("M 154 54 C 120 46 78 90 76 " + (bot - 12) + " C 76 " + bot + " 96 " + (bot + 6) + " 150 " + (bot - 4) + " L 154 104 Z", LUNG);
    s += path("M 166 54 C 200 46 242 90 244 " + (bot - 12) + " C 244 " + bot + " 224 " + (bot + 6) + " 170 " + (bot - 4) + " L 166 104 Z", LUNG);
    s += rect(155, 8, 10, 90, AIR) + path("M 156 96 L 132 112 M 164 96 L 188 112", "none", " stroke=\"" + AIR + "\" stroke-width=\"7\"");
    s += ribChain(L) + ribChain(R);
    s += path(d, "none", " stroke=\"#c0605a\" stroke-width=\"4\"");
    if (inn) s += arr(160, 0, 160, 86, BLUE, 2) + arr(160, 90, 138, 104, BLUE, 2) + arr(160, 90, 182, 104, BLUE, 2) + T(172, 12, "air moves into lungs", "không khí đi vào phổi", "start");
    else s += arr(160, 104, 160, 2, BLUE, 2) + ln(138, 104, 160, 92, BLUE, 2) + ln(182, 104, 160, 92, BLUE, 2) + T(172, 12, "air moves out of lungs", "không khí đi ra khỏi phổi", "start");
    s += lab(L[3][0], L[3][1], 18, inn ? 50 : 56, "rib", "xương sườn", "above");
    s += lab(R[5][0] + 2, R[5][1] - 6, 300, R[5][1] - 30, "intercostal|muscles", "cơ|liên sườn", "start");
    s += lab(214, inn ? 186 : 158, 300, inn ? 198 : 184, "diaphragm", "cơ hoành", "start");
    s += T(160, 226, inn ? "breathing in" : "breathing out", inn ? "hít vào" : "thở ra", "middle", " font-weight=\"bold\"");
    return svg("0 0 360 232", s);
  }
  var figIn = breath(true), figOut = breath(false);

  // a model of breathing movements (p. 23)
  var figSyringe = (function () {
    var s = "";
    s += rect(60, 40, 44, 150, "#ffffff", " fill-opacity=\"0.4\"");
    for (var y = 50; y <= 186; y += 4) s += ln(60, y, y % 20 === 10 ? 70 : 65, y, "currentColor", 0.5);
    [10, 20, 30, 40, 50].forEach(function (n, i) { s += T(74, 64 + i * 26, String(n), String(n), "start", " font-size=\"8\""); });
    s += path("M 66 44 L 98 44 L 96 100 C 94 132 70 132 68 100 Z", "#2f6fd0", " fill-opacity=\"0.85\"");
    s += rect(56, 20, 52, 26, "#d9935a", " rx=\"4\"") + circ(82, 22, 2, "currentColor");
    s += rect(60, 140, 44, 12, "#e5e5e5") + rect(78, 152, 8, 52, "#e5e5e5") + rect(62, 204, 40, 8, "#e5e5e5", " rx=\"2\"");
    s += lab(84, 22, 150, 10, "small hole", "lỗ nhỏ", "start");
    s += lab(108, 33, 150, 34, "rubber bung", "nút cao su", "start");
    s += lab(104, 70, 150, 64, "syringe with end cut off", "ống tiêm đã cắt đầu", "start");
    s += lab(94, 100, 150, 96, "balloon", "bóng bay", "start");
    s += lab(104, 146, 150, 146, "plunger", "pít-tông", "start");
    return svg("0 0 300 218", s);
  })();

  // ---------- 1.4 ----------
  // energy is released from glucose inside mitochondria (p. 26)
  var figMito = (function () {
    var s = "";
    s += path("M 40 112 C 40 80 110 72 170 74 C 240 76 280 92 278 124 C 276 160 220 176 150 174 C 80 172 40 150 40 112 Z", "#9db4e8", " fill-opacity=\"0.3\"");
    s += ell(92, 136, 26, 17, NUC);
    s += path("M 180 106 C 196 106 204 114 202 124 C 200 134 186 138 172 136 C 158 134 152 126 154 118 C 156 110 166 106 180 106 Z", "#c9c9c9");
    s += path("M 160 118 Q 166 110 170 122 Q 176 132 182 118 Q 188 108 194 124", "none", " stroke-width=\"0.7\"");
    var star = "";
    for (var k = 0; k < 12; k++) { var a = k * Math.PI / 6, rr = k % 2 ? 22 : 40; star += (k ? " L " : "M ") + r1(178 + rr * Math.cos(a)) + " " + r1(121 + rr * Math.sin(a)); }
    s = s.replace("<path d=\"M 180 106", "<path d=\"" + star + " Z\" fill=\"#ffe680\" fill-opacity=\"0.7\" stroke=\"none\"/><path d=\"M 180 106");
    s += arr(140, 14, 172, 112, BLUE, 1.6) + arr(222, 14, 186, 112, BLUE, 1.6) + arr(172, 130, 140, 212, BLUE, 1.6) + arr(186, 130, 222, 212, BLUE, 1.6);
    s += T(132, 12, "glucose", "glucose", "end") + T(228, 12, "oxygen", "oxygen", "start");
    s += T(134, 224, "water", "nước", "end") + T(228, 224, "carbon dioxide", "carbon dioxide", "start");
    s += T(222, 116, "energy|released", "năng lượng|được giải phóng", "start");
    s += lab(198, 126, 292, 150, "mitochondrion", "ti thể", "start");
    s += lab(92, 136, 30, 196, "nucleus", "nhân", "below");
    return svg("0 0 380 236", s);
  })();

  // investigating respiration in peas (p. 28)
  var figPeas = (function () {
    var s = "";
    function flask(x, live) {
      var t = path("M " + (x - 16) + " 60 L " + (x - 16) + " 96 L " + (x - 56) + " 196 L " + (x + 56) + " 196 L " + (x + 16) + " 96 L " + (x + 16) + " 60", "none", " stroke=\"#c9b38a\" stroke-width=\"7\" stroke-dasharray=\"3 2\"");
      t += path("M " + (x - 14) + " 56 L " + (x - 14) + " 98 L " + (x - 50) + " 190 L " + (x + 50) + " 190 L " + (x + 14) + " 98 L " + (x + 14) + " 56", "#ffffff", " fill-opacity=\"0.5\"");
      for (var i = 0; i < 34; i++) {
        var px = x - 44 + (i % 9) * 11 + (Math.floor(i / 9) % 2) * 5, py = 182 - Math.floor(i / 9) * 9;
        if (Math.abs(px - x) < 44 - (182 - py) * 0.36) t += circ(r1(px), py, 4.4, live ? "#4caf50" : "#b7c98a", " stroke-width=\"0.4\"");
      }
      t += path("M " + (x - 16) + " 56 C " + (x - 20) + " 44 " + (x - 6) + " 40 " + x + " 46 C " + (x + 6) + " 40 " + (x + 20) + " 44 " + (x + 16) + " 56 Z", "#ffffff");
      t += rect(x - 2.5, 6, 5, 122, "#ffffff", " rx=\"2.5\"") + rect(x - 2, 112, 4, 16, RED, " rx=\"2\"");
      return t;
    }
    s += flask(190, false) + flask(330, true);
    s += lab(188, 16, 120, 16, "thermometer", "nhiệt kế", "end");
    s += lab(178, 48, 120, 44, "cotton wool", "bông gòn", "end");
    s += lab(176, 80, 120, 74, "flask", "bình", "end");
    s += lab(154, 140, 120, 112, "insulating material|wrapped round|the outside", "vật liệu cách nhiệt|quấn quanh|bên ngoài", "end");
    s += lab(190, 184, 190, 204, "dead peas", "hạt đậu chết", "below");
    s += lab(330, 184, 330, 204, "live, germinating peas", "hạt đậu sống đang nảy mầm", "below");
    return svg("0 0 400 226", s);
  })();

  // ---------- 1.5 ----------
  function rbc(x, y, r) { return circ(x, y, r, RBCC, " stroke-width=\"0.4\"") + circ(x, y, r * 0.38, "#f08a8a", " stroke=\"none\""); }
  function wbcLobed(x, y, r) {
    return circ(x, y, r, "#e9e4f5") + path("M " + (x - r * 0.5) + " " + (y - r * 0.2) + " C " + (x - r * 0.6) + " " + (y - r * 0.7) + " " + (x + r * 0.1) + " " + (y - r * 0.7) + " " + x + " " + (y - r * 0.2) +
      " C " + (x + r * 0.5) + " " + (y - r * 0.5) + " " + (x + r * 0.7) + " " + (y + r * 0.1) + " " + (x + r * 0.2) + " " + (y + r * 0.2) + " C " + (x + r * 0.5) + " " + (y + r * 0.6) + " " + (x - r * 0.3) + " " + (y + r * 0.7) + " " + (x - r * 0.2) + " " + (y + r * 0.2) +
      " C " + (x - r * 0.7) + " " + (y + r * 0.4) + " " + (x - r * 0.8) + " " + y + " " + (x - r * 0.5) + " " + (y - r * 0.2) + " Z", NUC);
  }
  // blood viewed through a microscope (p. 32)
  var figBlood = (function () {
    var s = "<rect x=\"4\" y=\"4\" width=\"252\" height=\"180\" rx=\"6\" fill=\"#fbf6dc\" stroke=\"currentColor\" stroke-width=\"0.8\"/>";
    var P = [[22, 22], [56, 18], [92, 26], [130, 20], [168, 24], [206, 18], [240, 28], [20, 60], [62, 56], [104, 62], [146, 58], [186, 64], [226, 60], [40, 94], [118, 98], [160, 96], [236, 96], [18, 130], [58, 128], [96, 134], [138, 132], [178, 128], [220, 134], [36, 166], [76, 164], [116, 168], [158, 166], [198, 168], [240, 164]];
    P.forEach(function (p) { s += rbc(p[0], p[1], 13); });
    s += wbcLobed(78, 96, 18) + wbcLobed(198, 98, 15);
    s += lab(224, 46, 268, 26, "blood plasma – the liquid part,|not red but very pale yellow", "huyết tương – phần lỏng,|không đỏ mà vàng rất nhạt", "start");
    s += lab(240, 96, 268, 86, "red blood cells", "hồng cầu", "start");
    s += lab(214, 98, 268, 120, "white blood cells –|the dark purple parts|are their nuclei", "bạch cầu –|phần tím đậm|là nhân của chúng", "start");
    s += ln(92, 96, 268, 120, "currentColor", 0.7);
    return svg("0 0 430 190", s);
  })();

  // a red blood cell (p. 33)
  var figRbc = svg("0 0 400 200",
    "<defs><radialGradient id=\"u8p1-rbc\" cx=\"0.5\" cy=\"0.5\" r=\"0.5\"><stop offset=\"0\" stop-color=\"#fff3e8\"/><stop offset=\"0.45\" stop-color=\"#f7c4a8\"/><stop offset=\"0.8\" stop-color=\"#ec7b6b\"/><stop offset=\"1\" stop-color=\"#e9877a\"/></radialGradient></defs>" +
    "<circle cx=\"230\" cy=\"100\" r=\"80\" fill=\"url(#u8p1-rbc)\" stroke=\"currentColor\" stroke-width=\"1\"/>" +
    lab(282, 39, 322, 30, "cell membrane", "màng tế bào", "start") + lab(280, 70, 322, 60, "cytoplasm", "tế bào chất", "start") +
    T(8, 40, "There is no nucleus,|so there is more room|for haemoglobin.", "Không có nhân,|nên có thêm chỗ|cho hemoglobin.", "start", " font-size=\"9\"") +
    T(8, 92, "The cytoplasm holds a|red pigment, haemoglobin,|which carries oxygen.", "Tế bào chất chứa|sắc tố đỏ hemoglobin,|chở oxygen.", "start", " font-size=\"9\"") +
    T(8, 144, "There are no mitochondria|in the cytoplasm.", "Không có ti thể|trong tế bào chất.", "start", " font-size=\"9\""));

  // how oxygen is transported around the body (p. 34)
  var figLoop = (function () {
    var s = "";
    // dashed loop of blood vessels
    s += path("M 150 50 C 70 50 70 250 150 260 M 290 50 C 370 50 370 250 290 260", "none", " stroke-dasharray=\"3 3\" stroke-width=\"0.8\"");
    s += arr(106, 230, 100, 210, "#8a2b6b", 1.4) + arr(100, 98, 108, 78, "#8a2b6b", 1.4) + arr(332, 78, 340, 98, RED, 1.4) + arr(340, 210, 334, 230, RED, 1.4);
    // alveolus with capillary at the top
    s += path("M 140 50 C 160 50 180 52 186 70 A 34 34 0 1 0 254 70 C 260 52 280 50 300 50", "none", " stroke=\"currentColor\" stroke-width=\"14\"");
    s += path("M 140 50 C 160 50 180 52 186 70 A 34 34 0 1 0 254 70 C 260 52 280 50 300 50", "none", " stroke=\"" + PLASMA + "\" stroke-width=\"11.5\"");
    s += path("M 206 4 L 206 50 A 18 18 0 1 0 234 50 L 234 4", "#ffffff", " stroke-width=\"1.4\"");
    [[150, 50, "#8a2b6b"], [172, 54, "#8a2b6b"], [189, 86, "#8a2b6b"], [206, 108, RBCC], [234, 108, RBCC], [251, 86, RBCC], [268, 54, RBCC], [290, 50, RBCC]].forEach(function (p) { s += ell(p[0], p[1], 5, 3.6, p[2]); });
    s += arr(214, 60, 207, 98, BLUE, 1.3) + arr(226, 60, 233, 98, BLUE, 1.3);
    // body cells with a capillary at the bottom
    for (var i = 0; i < 7; i++) {
      var cx = 166 + i * 18;
      s += path("M " + (cx - 9) + " 238 L " + (cx + 9) + " 238 L " + (cx + 9) + " 256 L " + (cx - 9) + " 256 Z", "#e2e9f8") + ell(cx, 247, 3.5, 2.4, NUC);
      s += path("M " + (cx - 9) + " 270 L " + (cx + 9) + " 270 L " + (cx + 9) + " 288 L " + (cx - 9) + " 288 Z", "#e2e9f8") + ell(cx, 279, 3.5, 2.4, NUC);
    }
    s += path("M 150 263 L 290 263", "none", " stroke=\"currentColor\" stroke-width=\"12\"") + path("M 150 263 L 290 263", "none", " stroke=\"" + PLASMA + "\" stroke-width=\"9.5\"");
    [[160, "#8a2b6b"], [182, "#8a2b6b"], [204, "#8a2b6b"], [226, RBCC], [248, RBCC], [270, RBCC]].forEach(function (p) { s += ell(p[0], 263, 5, 3.4, p[1]); });
    s += arr(222, 264, 222, 248, BLUE, 1.3) + arr(236, 262, 236, 280, BLUE, 1.3);
    s += lab(243, 30, 300, 14, "alveolus in lungs", "phế nang trong phổi", "start");
    s += T(220, 136, "oxygen diffuses from|alveolus into blood", "oxygen khuếch tán từ|phế nang vào máu", "middle", " font-size=\"9\"");
    s += T(220, 166, "haemoglobin in red blood|cells picks up oxygen", "hemoglobin trong hồng cầu|nhận oxygen", "middle", " font-size=\"9\"");
    s += T(220, 206, "haemoglobin in red blood|cells gives away oxygen", "hemoglobin trong hồng cầu|nhả oxygen", "middle", " font-size=\"9\"");
    s += T(220, 304, "oxygen diffuses into body cells", "oxygen khuếch tán vào tế bào cơ thể", "middle", " font-size=\"9\"");
    s += lab(284, 280, 316, 292, "body cells", "tế bào cơ thể", "start");
    s += T(372, 60, "blood containing|a lot of oxygen|flows away from|the lungs", "máu chứa|nhiều oxygen|chảy ra|khỏi phổi", "start", " font-size=\"9\"");
    s += T(4, 176, "blood containing|a small amount of|oxygen flows away|from body cells", "máu chứa|ít oxygen|chảy ra khỏi|các tế bào cơ thể", "start", " font-size=\"9\"");
    return svg("0 0 450 312", s);
  })();

  // a white blood cell captures a pathogen (p. 35)
  var figEngulf = (function () {
    var s = "";
    function cell(x, y, mouth, inside) {
      var t = mouth
        ? path("M " + (x - 30) + " " + y + " C " + (x - 30) + " " + (y - 34) + " " + (x + 30) + " " + (y - 34) + " " + (x + 30) + " " + y + " C " + (x + 30) + " " + (y + 34) + " " + (x - 30) + " " + (y + 34) + " " + (x - 30) + " " + (y + 10) + " C " + (x - 20) + " " + (y + 12) + " " + (x - 18) + " " + (y - 4) + " " + (x - 30) + " " + (y - 6) + " Z", "#e9e4f5")
        : circ(x, y, 31, "#e9e4f5");
      t += path("M " + (x + 2) + " " + (y - 14) + " C " + (x + 18) + " " + (y - 20) + " " + (x + 22) + " " + (y - 2) + " " + (x + 10) + " " + (y + 2) + " C " + (x + 20) + " " + (y + 10) + " " + (x + 8) + " " + (y + 22) + " " + (x - 2) + " " + (y + 14) + " C " + (x - 12) + " " + (y + 18) + " " + (x - 14) + " " + (y + 6) + " " + (x - 4) + " " + (y + 4) + " C " + (x - 8) + " " + (y - 6) + " " + (x - 6) + " " + (y - 12) + " " + (x + 2) + " " + (y - 14) + " Z", NUC);
      if (inside) t += circ(x - 16, y, 7, "#ffffff") + ell(x - 16, y, 2.2, 4, "#e5b53a");
      return t;
    }
    s += cell(70, 52, false, false) + ell(34, 36, 2.4, 5, "#e5b53a");
    s += cell(190, 82, true, false) + ell(164, 80, 2.4, 5, "#e5b53a");
    s += cell(310, 52, false, true);
    s += arr(108, 62, 152, 74, "currentColor", 1.2) + arr(228, 74, 272, 62, "currentColor", 1.2);
    s += lab(34, 32, 32, 6, "pathogen", "mầm bệnh", "above");
    s += lab(96, 36, 120, 14, "white blood cell", "bạch cầu", "start");
    s += T(70, 106, "1", "1", "middle", " font-weight=\"bold\"") + T(190, 134, "2", "2", "middle", " font-weight=\"bold\"") + T(310, 106, "3", "3", "middle", " font-weight=\"bold\"");
    return svg("0 -14 360 156", s);
  })();

  // antibodies (p. 35)
  var figAntibody = (function () {
    var s = "";
    function bac(x, y, rot) { return ell(x, y, 2.4, 6, "#e5b53a", " transform=\"rotate(" + rot + " " + x + " " + y + ")\""); }
    function Y(x, y, rot) { return "<path d=\"M " + x + " " + (y + 4) + " L " + x + " " + y + " L " + (x - 3) + " " + (y - 3) + " M " + x + " " + y + " L " + (x + 3) + " " + (y - 3) + "\" fill=\"none\" stroke=\"" + RED + "\" stroke-width=\"1\" transform=\"rotate(" + rot + " " + x + " " + y + ")\"/>"; }
    [[30, 40, 20], [44, 30, -30], [58, 44, 60], [40, 56, 110], [66, 30, 10]].forEach(function (b) { s += bac(b[0], b[1], b[2]); });
    s += T(10, 88, "1  Bacteria get into the|body. Some kinds are|pathogens.", "1  Vi khuẩn vào|cơ thể. Một số loại|là mầm bệnh.", "start", " font-size=\"9\"");
    // a white blood cell makes antibodies that stick to the bacteria
    s += circ(250, 56, 32, "#e9e4f5") + circ(256, 56, 22, NUC);
    [[162, 44, 30], [172, 60, -20], [180, 40, 70], [168, 74, 120]].forEach(function (b) { s += bac(b[0], b[1], b[2]); });
    [[156, 36, 200], [170, 34, 160], [186, 50, 90], [178, 66, 60], [158, 56, 260], [176, 84, 40], [200, 30, 100], [206, 56, 90], [200, 80, 80], [212, 96, 60], [214, 18, 120]].forEach(function (y) { s += Y(y[0], y[1], y[2]); });
    s += T(300, 26, "2  Some white", "2  Một số", "start", " font-size=\"9\"") + T(300, 37, "blood cells make|antibodies, which|stick to the bacteria.", "bạch cầu tạo ra|kháng thể bám|vào vi khuẩn.", "start", " font-size=\"9\"");
    // a clump of bacteria is captured by another white blood cell
    s += path("M 100 136 C 100 104 160 104 166 124 C 152 122 146 132 152 140 C 146 150 152 158 166 156 C 160 176 100 172 100 136 Z", "#e9e4f5");
    s += path("M 112 128 C 118 118 132 118 134 128 C 142 132 140 144 132 146 C 128 156 112 154 114 144 C 106 140 106 132 112 128 Z", NUC);
    [[160, 132, 20], [166, 142, -40], [172, 134, 80], [168, 150, 10], [176, 146, 120]].forEach(function (b) { s += bac(b[0], b[1], b[2]); });
    [[164, 128, 0], [174, 140, 90], [162, 148, 200], [178, 152, 140], [170, 156, 250]].forEach(function (y) { s += Y(y[0], y[1], y[2]); });
    s += T(196, 128, "3  The antibodies kill the bacteria, or stick", "3  Kháng thể giết vi khuẩn, hoặc dính", "start", " font-size=\"9\"") +
      T(196, 139, "them together so that other white blood|cells can come and kill them.", "chúng lại với nhau để bạch cầu|khác đến giết chúng.", "start", " font-size=\"9\"");
    return svg("0 0 400 180", s);
  })();

  (window.GAME_PAGE = window.GAME_PAGE || []).push({
    book: "s8", unit: 1,
    sections: {
      "1.1": {
        defs: {
          "respiration": { en: "a series of chemical reactions in every living cell that releases energy from food", vi: "chuỗi phản ứng hóa học trong mọi tế bào sống, giải phóng năng lượng từ thức ăn" },
          "aerobic respiration": { en: "respiration that uses oxygen and makes carbon dioxide as a waste product", vi: "hô hấp có dùng oxygen và thải ra carbon dioxide" },
          "respiratory system": { en: "the organs that take oxygen out of the air and get rid of carbon dioxide", vi: "các cơ quan lấy oxygen từ không khí và thải carbon dioxide ra ngoài" },
          "trachea": { en: "the tube that carries air from the nose and mouth down towards the lungs", vi: "ống dẫn khí từ mũi và miệng xuống phổi" },
          "windpipe": { en: "another name for the trachea", vi: "tên gọi khác của khí quản (trachea)" },
          "cartilage": { en: "a strong, bendy material; rings of it keep the trachea and bronchi open", vi: "chất dai, chắc và hơi dẻo; các vòng sụn giữ cho khí quản và phế quản luôn mở" },
          "bronchi": { en: "the two tubes that the trachea splits into, one going to each lung (one of them is a bronchus)", vi: "hai ống do khí quản chia ra, mỗi ống đi vào một lá phổi (một ống gọi là bronchus)" },
          "bronchus": { en: "one of the two tubes that carry air from the trachea into a lung", vi: "một trong hai ống dẫn khí từ khí quản vào một lá phổi" },
          "bronchiole": { en: "a small tube that branches off a bronchus, deep inside the lung", vi: "ống nhỏ tách ra từ phế quản, nằm sâu trong phổi" },
          "air sac": { en: "a tiny space at the end of a bronchiole, where oxygen goes into the blood", vi: "khoang rất nhỏ ở cuối tiểu phế quản, nơi oxygen đi vào máu" },
          "larynx": { en: "the wider part at the top of the trachea that holds the vocal cords", vi: "phần rộng ở đầu trên khí quản, chứa dây thanh âm" },
          "voicebox": { en: "another name for the larynx", vi: "tên gọi khác của thanh quản (larynx)" },
          "vocal cords": { en: "bands of muscle across the larynx that make a sound when they vibrate", vi: "các dải cơ căng ngang thanh quản, phát ra âm thanh khi rung" }
        },
        blocks: [
          { h: { en: "Getting started", vi: "Khởi động" } },
          { key: { en: "**Respiration** is one of the characteristics that all living things share.", vi: "**Hô hấp tế bào (respiration)** là một trong những đặc trưng chung của mọi sinh vật." }, ideas: [0] },
          { q: [
            { en: "With a partner, choose the correct statement in each pair, and be ready to share your ideas.", vi: "Cùng bạn, chọn câu đúng trong mỗi cặp và sẵn sàng chia sẻ ý kiến." },
            { en: "Pair 1: Respiration happens inside all the cells of your body. / Respiration happens only in the cells of your lungs.", vi: "Cặp 1: Hô hấp diễn ra trong mọi tế bào của cơ thể. / Hô hấp chỉ diễn ra trong tế bào phổi." },
            { en: "Pair 2: Respiration releases energy from food. / Respiration uses up energy.", vi: "Cặp 2: Hô hấp giải phóng năng lượng từ thức ăn. / Hô hấp tiêu hao năng lượng." },
            { en: "Pair 3: Respiration happens in all living things. / Respiration happens in animals but not in plants.", vi: "Cặp 3: Hô hấp diễn ra ở mọi sinh vật. / Hô hấp diễn ra ở động vật nhưng không ở thực vật." }
          ] },
          { h: { en: "Why we need oxygen", vi: "Vì sao ta cần oxygen" } },
          { key: { en: "Respiration is a series of ==chemical reactions inside every living cell==.", vi: "Hô hấp là một chuỗi ==phản ứng hóa học diễn ra trong mọi tế bào sống==." }, ideas: [0] },
          { pts: [
            { en: "The kind that usually happens in our cells is **aerobic respiration**: it ==uses oxygen==.", vi: "Kiểu thường diễn ra trong tế bào của ta là **hô hấp hiếu khí (aerobic respiration)**: nó ==dùng oxygen==." },
            { en: "The cells make carbon dioxide as a waste product.", vi: "Tế bào tạo ra carbon dioxide như một chất thải." }
          ], ideas: [1] },
          { pts: [
            { en: "Air contains oxygen. When you breathe, air goes into your lungs and some of its oxygen passes into your blood.", vi: "Không khí có oxygen. Khi em thở, không khí vào phổi và một phần oxygen đi vào máu." },
            { en: "The blood carries the oxygen to every cell, which uses it for respiration.", vi: "Máu chở oxygen đến mọi tế bào; tế bào dùng nó để hô hấp." },
            { en: "The blood picks up the waste carbon dioxide from the cells and takes it back to the lungs.", vi: "Máu nhận carbon dioxide thải ra từ tế bào và đưa nó trở lại phổi." }
          ], ideas: [2] },
          { pts: [
            { en: "The organs that take oxygen out of the air and get rid of carbon dioxide form the **respiratory system**.", vi: "Các cơ quan lấy oxygen từ không khí và thải carbon dioxide hợp thành **hệ hô hấp (respiratory system)**." }
          ], ideas: [3] },
          { q: [ { en: "The book shows a model of the human body with the lungs in pink. Which other organs in such a model can you name?", vi: "Sách có hình mô hình cơ thể người với phổi tô màu hồng. Em gọi được tên những cơ quan nào khác trong mô hình đó?" } ] },
          { h: { en: "The structure of the human respiratory system", vi: "Cấu tạo hệ hô hấp của người" } },
          { key: { en: "Air travels along ==a set of branching tubes== to reach deep inside the lungs.", vi: "Không khí đi theo ==một hệ ống phân nhánh== để vào sâu trong phổi." }, ideas: [4] },
          { fig: { svg: figSystem, caption: { en: "The human respiratory system. In the book the white spaces are the tubes (bronchi and bronchioles) that air moves through.", vi: "Hệ hô hấp của người. Trong sách, các khoảng trắng là những ống (phế quản và tiểu phế quản) mà không khí đi qua." }, wide: true } },
          { pts: [
            { en: "Air enters through your nose or mouth. Both of them lead to your **trachea**.", vi: "Không khí vào qua mũi hoặc miệng. Cả hai đều thông với **khí quản (trachea)**." },
            { en: "Another name for the trachea is the **windpipe**.", vi: "Khí quản còn được gọi là **ống khí (windpipe)**." }
          ], ideas: [4] },
          { pts: [
            { en: "Strong rings of **cartilage** go round the trachea. They ==keep it open so it cannot collapse==, so air keeps moving in and out.", vi: "Các vòng **sụn (cartilage)** chắc bao quanh khí quản. Chúng ==giữ khí quản luôn mở, không bị xẹp==, nên không khí vào ra liên tục." },
            { en: "Run your fingers down the front of your neck: you can feel these rings.", vi: "Vuốt ngón tay dọc phía trước cổ: em sẽ cảm nhận được các vòng sụn này." }
          ], ideas: [5] },
          { pts: [
            { en: "The trachea splits into two **bronchi**. One of them is called a **bronchus**.", vi: "Khí quản chia thành hai **phế quản (bronchi)**. Mỗi ống gọi là một **bronchus**." },
            { en: "The bronchi have cartilage to support them too. ==One bronchus goes to each lung== and carries air deep into it.", vi: "Phế quản cũng có sụn nâng đỡ. ==Mỗi phế quản đi vào một lá phổi== và đưa không khí vào sâu bên trong." }
          ], ideas: [6] },
          { pts: [
            { en: "Each bronchus divides into several smaller tubes, the **bronchioles**. The branches let air reach deeper into the lungs.", vi: "Mỗi phế quản chia thành nhiều ống nhỏ hơn là **tiểu phế quản (bronchiole)**. Nhờ phân nhánh, không khí vào sâu hơn trong phổi." },
            { en: "The bronchioles end in many tiny **air sacs**. Here ==oxygen goes into the blood and carbon dioxide comes out== (Topic 1.2).", vi: "Tiểu phế quản tận cùng bằng rất nhiều **túi khí (air sac)** nhỏ li ti. Tại đây ==oxygen vào máu và carbon dioxide đi ra== (Bài 1.2)." }
          ], ideas: [7] },
          { q: [
            { en: "1  Trace a path on the diagram from the entrance to the nose or mouth, along the airway and down into the lungs. List, in order, the structures the air passes through.", vi: "1  Lần theo sơ đồ từ lối vào mũi hoặc miệng, dọc đường dẫn khí xuống phổi. Liệt kê theo thứ tự các cấu trúc mà không khí đi qua." },
            { en: "2  Now list the same structures in the order the air meets them on its way out of the lungs and back to your surroundings.", vi: "2  Giờ hãy liệt kê các cấu trúc đó theo thứ tự không khí gặp khi đi ra khỏi phổi trở lại môi trường." }
          ] },
          { h: { en: "Think like a scientist: Looking at lungs", vi: "Tư duy như nhà khoa học: Quan sát phổi" } },
          { key: { en: "Use ==sight and touch== to observe real lungs, and record what you notice.", vi: "Dùng ==thị giác và xúc giác== để quan sát phổi thật, rồi ghi lại những gì em nhận thấy." }, ideas: [8] },
          { pts: [
            { en: "You need: a set of lungs from an animal such as a sheep or a goat (from a butcher) and a big board to put them on.", vi: "Cần có: một bộ phổi động vật như cừu hoặc dê (mua ở hàng thịt) và một tấm bảng lớn để đặt lên." },
            { en: "Also hot water, soap and towels, to wash your hands after handling the lungs.", vi: "Thêm nước nóng, xà phòng và khăn để rửa tay sau khi chạm vào phổi." },
            { en: "Before you start, read the questions and make a risk assessment: how will you reduce or avoid each risk?", vi: "Trước khi bắt đầu, đọc các câu hỏi và đánh giá rủi ro: em sẽ giảm hoặc tránh từng rủi ro thế nào?" }
          ], ideas: [8] },
          { q: [
            { en: "1  Describe how the lungs look. You may make a labelled drawing instead.", vi: "1  Mô tả hình dạng bên ngoài của phổi. Em có thể vẽ hình có chú thích thay cho lời mô tả." },
            { en: "2  Press the lungs gently. How do they feel? Suggest a reason, using the diagram of the respiratory system.", vi: "2  Ấn nhẹ vào phổi. Em cảm thấy thế nào? Hãy gợi ý lí do, dựa vào sơ đồ hệ hô hấp." },
            { en: "3  Find the tube that carries air down to the lungs. a What is it called? b How does it feel? c Where does it split into two, and what are these two tubes called? d What is the wider part at its top called, and what does it do?", vi: "3  Tìm ống dẫn khí xuống phổi. a Ống đó tên là gì? b Sờ vào thấy thế nào? c Ống chia đôi ở đâu, hai ống đó tên là gì? d Phần rộng ở đầu trên tên là gì, có chức năng gì?" }
          ] },
          { h: { en: "Activity: What does the larynx do?", vi: "Hoạt động: Thanh quản làm gì?" } },
          { key: { en: "The **larynx** holds the **vocal cords**: when they ==vibrate, they make a sound==.", vi: "**Thanh quản (larynx)** chứa **dây thanh âm (vocal cords)**: khi chúng ==rung sẽ phát ra âm thanh==." }, ideas: [9] },
          { pts: [
            { en: "The larynx is also called the **voicebox**. Rest your fingertips on it, close your lips and hum loudly. Can you feel it vibrate?", vi: "Thanh quản còn gọi là **hộp thanh âm (voicebox)**. Đặt đầu ngón tay lên đó, khép môi và ngân thật to. Em có thấy nó rung không?" },
            { en: "The vocal cords are bands of muscle stretched across the larynx – a bit like the strings of a guitar.", vi: "Dây thanh âm là những dải cơ căng ngang thanh quản – hơi giống dây đàn guitar." },
            { en: "Hum a high note, then a very deep one. Can you feel the larynx change as the sound changes?", vi: "Ngân một nốt cao, rồi một nốt thật trầm. Em có thấy thanh quản thay đổi khi âm thanh đổi không?" }
          ], ideas: [9] },
          { q: [ { en: "The diagram has many new words. How will you learn it and all its labels? In a test, the diagram may look a little different.", vi: "Sơ đồ có rất nhiều từ mới. Em sẽ học sơ đồ và mọi chú thích của nó thế nào? Trong bài kiểm tra, sơ đồ có thể hơi khác." } ] }
        ],
        extend: [
          { src: 0, icon: "👃", tag: { en: "Your body", vi: "Cơ thể em" }, q: { en: "Is it better to breathe through your nose or your mouth?", vi: "Thở bằng mũi hay bằng miệng thì tốt hơn?" }, a: { en: "Through your nose. Hairs and mucus there ==trap dust==, and the air is warmed and made moist before it reaches the lungs – useful on days with a lot of PM2.5 dust.", vi: "Bằng mũi. Lông mũi và chất nhầy ==giữ lại bụi==, không khí được làm ấm và ẩm trước khi xuống phổi – rất có ích những ngày nhiều bụi mịn PM2.5." } },
          { src: 1, icon: "🍚", tag: { en: "Health", vi: "Sức khỏe" }, q: { en: "Why do you choke if you laugh while you swallow?", vi: "Vì sao vừa ăn vừa cười dễ bị sặc?" }, a: { en: "When you swallow, a flap called the epiglottis ==covers the entrance to the trachea==, so food goes down the gullet. Talking or laughing can let food slip into the airway.", vi: "Khi nuốt, nắp thanh quản (epiglottis) ==đậy lối vào khí quản== để thức ăn xuống thực quản. Vừa nói cười, thức ăn có thể lọt vào đường thở." } },
          { src: 2, icon: "🦴", tag: { en: "Your body", vi: "Cơ thể em" }, q: { en: "Are the rings of cartilage complete circles?", vi: "Các vòng sụn có khép kín thành vòng tròn không?" }, a: { en: "No – they are ==C-shaped==. The open side faces the gullet just behind, so the gullet can stretch when you swallow a big mouthful.", vi: "Không – chúng có ==hình chữ C==. Chỗ hở quay về phía thực quản nằm ngay sau, nên thực quản phình ra được khi ta nuốt miếng to." } },
          { src: 3, icon: "🫧", tag: { en: "Record", vi: "Kỉ lục" }, q: { en: "How many air sacs are there in your lungs?", vi: "Phổi của em có bao nhiêu túi khí?" }, a: { en: "An adult's lungs have about ==300–500 million air sacs==.", vi: "Phổi người trưởng thành có khoảng ==300–500 triệu túi khí==." } }
        ]
      },
      "1.2": {
        defs: {
          "alveoli": { en: "the tiny air sacs in the lungs (one of them is an alveolus)", vi: "các túi khí rất nhỏ trong phổi (một túi gọi là alveolus)" },
          "capillaries": { en: "very tiny blood vessels with walls only one cell thick", vi: "các mạch máu rất nhỏ, thành chỉ dày một lớp tế bào" },
          "gas exchange": { en: "oxygen moving from the air into the blood, and carbon dioxide moving from the blood into the air", vi: "oxygen đi từ không khí vào máu, còn carbon dioxide đi từ máu ra không khí" },
          "diffusion": { en: "particles spreading from where there are a lot of them to where there are fewer", vi: "sự lan tỏa của các hạt từ nơi có nhiều hạt sang nơi có ít hạt" },
          "haemoglobin": { en: "the red pigment in red blood cells that combines with oxygen", vi: "sắc tố đỏ trong hồng cầu, kết hợp với oxygen" },
          "analogy": { en: "something simple we use to stand for a real thing, to help us think about it", vi: "một vật đơn giản dùng để đại diện cho vật thật, giúp ta suy nghĩ về nó" },
          "limewater": { en: "a clear liquid that goes cloudy (milky) when carbon dioxide bubbles through it", vi: "chất lỏng trong suốt, hóa đục (trắng sữa) khi có carbon dioxide sục qua" },
          "expired air": { en: "the air that you breathe out", vi: "không khí em thở ra" },
          "inspired air": { en: "the air that you breathe in", vi: "không khí em hít vào" }
        },
        blocks: [
          { h: { en: "Getting started", vi: "Khởi động" } },
          { key: { en: "This topic is about two gases: oxygen and carbon dioxide.", vi: "Bài này nói về hai chất khí: oxygen và carbon dioxide." }, ideas: [3] },
          { fig: { svg: figParticles, caption: { en: "The particles in three states of matter, A, B and C", vi: "Các hạt ở ba thể A, B và C" } } },
          { q: [
            { en: "1  Which diagram shows the particles in a gas?", vi: "1  Hình nào cho thấy các hạt trong chất khí?" },
            { en: "2  Choose the right words: In a gas, the particles are far apart / touching each other. In a gas, the particles move freely / vibrate on the spot.", vi: "2  Chọn từ đúng: Trong chất khí, các hạt ở xa nhau / chạm vào nhau. Trong chất khí, các hạt chuyển động tự do / dao động tại chỗ." }
          ] },
          { h: { en: "Air sacs", vi: "Túi khí" } },
          { key: { en: "Under a powerful microscope, the lungs are ==mostly holes==: the air sacs.", vi: "Dưới kính hiển vi mạnh, phổi ==gần như toàn là lỗ==: đó là các túi khí." }, ideas: [0] },
          { pts: [
            { en: "Another name for the air sacs is **alveoli**.", vi: "Túi khí còn được gọi là **phế nang (alveoli)**." }
          ], ideas: [0] },
          { pts: [
            { en: "Lots of very tiny blood vessels wrap around the air sacs. They are the **capillaries** – too small to see in the photo.", vi: "Rất nhiều mạch máu nhỏ li ti quấn quanh túi khí. Đó là các **mao mạch (capillaries)** – quá nhỏ để thấy trong ảnh." }
          ], ideas: [1] },
          { h: { en: "The structure of an air sac", vi: "Cấu tạo một túi khí" } },
          { key: { en: "Between the air and the blood there are ==only two very thin cells==.", vi: "Giữa không khí và máu ==chỉ có hai tế bào rất mỏng==." }, ideas: [2] },
          { fig: { svg: figAirSac, caption: { en: "An air sac in the lungs, with a blood capillary around it", vi: "Một túi khí trong phổi, có mao mạch máu bao quanh" }, wide: true } },
          { pts: [
            { en: "The wall of an air sac is ==one layer of very thin cells==.", vi: "Thành túi khí là ==một lớp tế bào rất mỏng==." },
            { en: "A capillary is pressed tightly against the outside of the alveolus. Its wall is also a single layer of very thin cells.", vi: "Mao mạch ép sát mặt ngoài phế nang. Thành mao mạch cũng chỉ là một lớp tế bào rất mỏng." }
          ], ideas: [2] },
          { h: { en: "Gas exchange in the air sacs", vi: "Trao đổi khí ở túi khí" } },
          { key: { en: "In the air sacs, ==oxygen goes into the blood and carbon dioxide comes out==: this is **gas exchange**.", vi: "Ở túi khí, ==oxygen vào máu còn carbon dioxide đi ra==: đó là **trao đổi khí (gas exchange)**." }, ideas: [3] },
          { pts: [
            { en: "Blood arriving at the air sac has come from the heart, and before that from the organs of the body.", vi: "Máu đến túi khí vừa đi từ tim tới, và trước đó từ các cơ quan trong cơ thể." },
            { en: "Cells in those organs respire: they use up oxygen and make carbon dioxide. So this blood has ==little oxygen and a lot of carbon dioxide==.", vi: "Tế bào ở các cơ quan đó hô hấp: dùng oxygen và tạo carbon dioxide. Nên máu này có ==ít oxygen và nhiều carbon dioxide==." },
            { en: "The air in the air sac came from outside: it has ==a lot of oxygen and little carbon dioxide==.", vi: "Không khí trong túi khí đến từ bên ngoài: nó có ==nhiều oxygen và ít carbon dioxide==." }
          ], ideas: [4] },
          { pts: [
            { en: "Oxygen is a gas, so its particles move freely. They pass easily through the thin cells into the blood. This is **diffusion**.", vi: "Oxygen là chất khí nên các hạt chuyển động tự do. Chúng dễ dàng đi qua các tế bào mỏng vào máu. Đó là **sự khuếch tán (diffusion)**." },
            { en: "The particles move ==from where there are many (the air) to where there are fewer (the blood)==. (More in Topic 3.7.)", vi: "Các hạt đi ==từ nơi có nhiều hạt (không khí) sang nơi có ít hạt (máu)==. (Xem thêm Bài 3.7.)" }
          ], ideas: [5] },
          { pts: [
            { en: "In the blood the oxygen dissolves. It then goes into the red blood cells and combines with **haemoglobin**.", vi: "Vào máu, oxygen hòa tan. Rồi nó đi vào hồng cầu và kết hợp với **hemoglobin (haemoglobin)**." }
          ], ideas: [6] },
          { pts: [
            { en: "Carbon dioxide goes the other way: there is a lot in the blood and little in the air sac, so it ==diffuses into the air in the air sac==.", vi: "Carbon dioxide đi theo chiều ngược lại: trong máu có nhiều, trong túi khí có ít, nên nó ==khuếch tán vào không khí trong túi khí==." }
          ], ideas: [7] },
          { h: { en: "Activity: Gases in and out", vi: "Hoạt động: Khí vào và khí ra" } },
          { q: [
            { en: "Copy the book's drawing of an air sac with a capillary around it (it has no labels).", vi: "Vẽ lại hình túi khí có mao mạch bao quanh trong sách (hình không có chú thích)." },
            { en: "1  Draw a green arrow to show how oxygen diffuses from the air into the blood.", vi: "1  Vẽ mũi tên xanh lá cho biết oxygen khuếch tán từ không khí vào máu thế nào." },
            { en: "2  How many cells does the oxygen pass through on its way from the air into the blood?", vi: "2  Oxygen đi qua bao nhiêu tế bào trên đường từ không khí vào máu?" },
            { en: "3  Draw a blue arrow to show how carbon dioxide diffuses from the blood into the air.", vi: "3  Vẽ mũi tên xanh dương cho biết carbon dioxide khuếch tán từ máu ra không khí thế nào." }
          ] },
          { h: { en: "Think like a scientist: Why are air sacs so small?", vi: "Tư duy như nhà khoa học: Vì sao túi khí lại nhỏ như vậy?" } },
          { key: { en: "Agar jelly stands for the lungs and a coloured dye for oxygen: ==compare a few big holes with many small ones==.", vi: "Thạch agar thay cho phổi, thuốc nhuộm màu thay cho oxygen: ==so sánh vài lỗ to với nhiều lỗ nhỏ==." }, ideas: [8] },
          { pts: [
            { en: "You need two Petri dishes of agar jelly, a cork-borer 10 mm across and one 5 mm across, coloured dye and a dropper pipette.", vi: "Cần hai đĩa Petri chứa thạch agar, một dụng cụ khoan nút đường kính 10 mm và một cái 5 mm, thuốc nhuộm màu và ống nhỏ giọt." },
            { en: "Make 8 evenly spaced holes in one dish with the large borer, and 32 holes in the other dish with the small borer.", vi: "Dùng khoan lớn tạo 8 lỗ cách đều trong một đĩa, và dùng khoan nhỏ tạo 32 lỗ trong đĩa kia." },
            { en: "Fill every hole with dye, the same amount in each. ==Do not get any dye on the jelly==.", vi: "Nhỏ thuốc nhuộm đầy mỗi lỗ, lượng như nhau. ==Không để thuốc nhuộm dính lên mặt thạch==." },
            { en: "Leave both dishes for at least 15 minutes. Predict what will happen, then record what you see.", vi: "Để yên hai đĩa ít nhất 15 phút. Dự đoán điều sẽ xảy ra, rồi ghi lại điều em quan sát được." }
          ], ideas: [8] },
          { fig: { svg: figAgar, caption: { en: "The two dishes of agar jelly, seen from above", vi: "Hai đĩa thạch agar nhìn từ trên xuống" } } },
          { pts: [
            { en: "The holes are an **analogy** for the air sacs, and the dye is an analogy for oxygen.", vi: "Các lỗ là một **phép tương tự (analogy)** cho túi khí, còn thuốc nhuộm là phép tương tự cho oxygen." },
            { en: "The 32 small holes hold ==the same total volume== as the 8 large holes.", vi: "32 lỗ nhỏ chứa ==tổng thể tích bằng== 8 lỗ lớn." }
          ], ideas: [9] },
          { q: [
            { en: "1  Explain how your observations help to show what happens to oxygen in the lungs.", vi: "1  Giải thích các quan sát của em giúp cho thấy điều gì xảy ra với oxygen trong phổi." },
            { en: "2  Use your observations to suggest why lots of very small air sacs are better than a few large ones.", vi: "2  Dựa vào quan sát, hãy gợi ý vì sao có nhiều túi khí rất nhỏ thì tốt hơn vài túi khí lớn." },
            { en: "3  Is agar jelly with holes a good model of the lungs? Explain your answer.", vi: "3  Thạch agar có lỗ có phải là mô hình tốt cho phổi không? Giải thích." }
          ] },
          { h: { en: "Think like a scientist: Comparing the carbon dioxide in inspired air and expired air", vi: "Tư duy như nhà khoa học: So sánh lượng carbon dioxide trong khí hít vào và khí thở ra" } },
          { key: { en: "**Limewater** helps you compare the carbon dioxide in **inspired air** (breathed in) and **expired air** (breathed out).", vi: "**Nước vôi trong (limewater)** giúp so sánh carbon dioxide trong **khí hít vào (inspired air)** và **khí thở ra (expired air)**." }, ideas: [10] },
          { pts: [
            { en: "Work with a partner. You need rubber tubing, glass tubing, two test tubes, two rubber bungs to fit them, and limewater.", vi: "Làm cùng bạn. Cần ống cao su, ống thủy tinh, hai ống nghiệm, hai nút cao su vừa ống nghiệm và nước vôi trong." },
            { en: "Safety: the rubber tubing must be perfectly clean. Never share the mouthpiece or lay it on the bench afterwards.", vi: "An toàn: ống cao su phải thật sạch. Không dùng chung đầu ngậm và không đặt nó lên mặt bàn sau khi làm." }
          ], ideas: [10] },
          { fig: { svg: figLime, caption: { en: "The apparatus: two tubes of limewater, A and B", vi: "Bộ dụng cụ: hai ống nghiệm nước vôi trong A và B" } } },
          { pts: [
            { en: "Assess the risks first. Then follow the glass tubing from the rubber tube into each test tube: how is it different in A and B?", vi: "Đánh giá rủi ro trước. Rồi lần theo ống thủy tinh từ ống cao su vào từng ống nghiệm: ở A và B khác nhau thế nào?" },
            { en: "Predict which tube will bubble if you blow gently, then try it. Do the same for sucking gently.", vi: "Dự đoán ống nào sủi bọt nếu em thổi nhẹ, rồi thử. Làm tương tự khi hút nhẹ." },
            { en: "Breathe gently in and out through the tubing. One tube bubbles as you breathe out, the other as you breathe in.", vi: "Hít vào và thở ra nhẹ nhàng qua ống. Một ống sủi bọt khi em thở ra, ống kia khi em hít vào." },
            { en: "Do not suck hard: limewater is not poisonous, but keep it out of your mouth. ==Stop when one tube goes cloudy== and note which.", vi: "Đừng hút mạnh: nước vôi không độc nhưng đừng để vào miệng. ==Dừng lại khi một ống hóa đục== và ghi lại đó là ống nào." }
          ], ideas: [11] },
          { q: [
            { en: "1  Through which tube did your expired air bubble?", vi: "1  Khí thở ra của em sủi qua ống nào?" },
            { en: "2  Through which tube did your inspired air bubble?", vi: "2  Khí hít vào của em sủi qua ống nào?" },
            { en: "3  In which tube did the limewater go cloudy first?", vi: "3  Nước vôi ở ống nào hóa đục trước?" },
            { en: "4  Name the gas that turns limewater cloudy.", vi: "4  Kể tên chất khí làm nước vôi trong hóa đục." },
            { en: "5  Complete, using A, B, expired, inspired, less or more: The limewater went cloudy first in tube … . This is the tube that … air bubbles through. Our results show that expired air contains … carbon dioxide than inspired air.", vi: "5  Hoàn thành, dùng A, B, expired, inspired, less hoặc more: Nước vôi hóa đục trước ở ống … . Đó là ống mà khí … sủi qua. Kết quả cho thấy khí thở ra chứa … carbon dioxide so với khí hít vào." },
            { en: "Self-assessment: how well did you work out the tubes, breathe with the right force and stop at the right time?", vi: "Tự đánh giá: em đã xác định ống, thở đúng lực và dừng đúng lúc tốt đến mức nào?" }
          ] }
        ],
        extend: [
          { src: 0, icon: "🏸", tag: { en: "Record", vi: "Kỉ lục" }, q: { en: "How big is the surface of all your air sacs?", vi: "Bề mặt của tất cả túi khí rộng bao nhiêu?" }, a: { en: "The 300–500 million alveoli, spread out flat, would cover about ==70 m²== – nearly a badminton court.", vi: "300–500 triệu phế nang trải phẳng ra sẽ rộng khoảng ==70 m²== – gần bằng một sân cầu lông." } },
          { src: 1, icon: "🚑", tag: { en: "Health", vi: "Sức khỏe" }, q: { en: "Is there still oxygen in the air you breathe out?", vi: "Khí thở ra còn oxygen không?" }, a: { en: "Yes. Inspired air has about 21% oxygen, and expired air still has ==about 16% oxygen==. That is why rescue breaths can still give oxygen to someone who has stopped breathing.", vi: "Còn. Khí hít vào có khoảng 21% oxygen, khí thở ra vẫn còn ==khoảng 16% oxygen==. Vì vậy thổi ngạt vẫn đưa được oxygen cho người đã ngừng thở." } },
          { src: 2, icon: "🐟", tag: { en: "Animals", vi: "Động vật" }, q: { en: "How do fish and insects exchange gases?", vi: "Cá và côn trùng trao đổi khí thế nào?" }, a: { en: "Fish use their gills; insects use a system of air tubes. In every animal the gas exchange surface is ==thin, moist and large==.", vi: "Cá dùng mang; côn trùng dùng hệ thống ống khí. Ở mọi loài, bề mặt trao đổi khí đều ==mỏng, ẩm và rộng==." } },
          { src: 3, icon: "🧪", tag: { en: "Chemistry", vi: "Hóa học" }, q: { en: "What is limewater, and why does it go cloudy?", vi: "Nước vôi trong là gì, vì sao nó hóa đục?" }, a: { en: "Limewater is a solution of calcium hydroxide. Carbon dioxide reacts with it to make ==calcium carbonate, which does not dissolve==, so the liquid turns milky.", vi: "Nước vôi trong là dung dịch calcium hydroxide. Carbon dioxide phản ứng với nó tạo ra ==calcium carbonate không tan==, nên nước vẩn đục." } }
        ]
      },
      "1.3": {
        defs: {
          "breathing": { en: "the movements of the ribs and diaphragm that move air into and out of the lungs", vi: "các cử động của xương sườn và cơ hoành đưa không khí vào và ra khỏi phổi" },
          "contract": { en: "when a muscle contracts, it gets shorter and pulls", vi: "khi cơ co, nó ngắn lại và kéo" },
          "relax": { en: "when a muscle relaxes, it goes back to its normal length", vi: "khi cơ giãn, nó trở lại độ dài bình thường" },
          "intercostal muscles": { en: "the muscles between the ribs", vi: "các cơ nằm giữa các xương sườn" },
          "diaphragm": { en: "a sheet of muscle under the lungs that separates the chest from the abdomen", vi: "tấm cơ nằm dưới phổi, ngăn cách lồng ngực với khoang bụng" }
        },
        blocks: [
          { h: { en: "Getting started", vi: "Khởi động" } },
          { q: [
            { en: "On your own: What is gas exchange? Where in your body does it happen?", vi: "Tự trả lời: Trao đổi khí là gì? Nó diễn ra ở đâu trong cơ thể?" },
            { en: "Does the air you breathe in contain more or less oxygen than the air you breathe out?", vi: "Khí hít vào chứa nhiều hay ít oxygen hơn khí thở ra?" },
            { en: "Is there any carbon dioxide in the air you breathe in? Do you think there is any oxygen in the air you breathe out?", vi: "Khí hít vào có carbon dioxide không? Em nghĩ khí thở ra có còn oxygen không?" }
          ] },
          { h: { en: "How much air can you breathe out?", vi: "Em thở ra được bao nhiêu không khí?" } },
          { key: { en: "Very simple apparatus can measure ==the volume of air you push out of your lungs in one breath==.", vi: "Dụng cụ rất đơn giản có thể đo ==thể tích không khí em đẩy ra khỏi phổi trong một hơi thở==." }, ideas: [0] },
          { pts: [
            { en: "You need a big plastic bottle with a lid, a measuring cylinder, bendy tubing, a marker pen, water and a big bowl.", vi: "Cần một chai nhựa to có nắp, ống đong, ống mềm, bút dạ, nước và một cái chậu to." },
            { en: "Safety: the bottle and tubing must be clean and the water safe to drink. Do not share the mouthpiece. Water on the floor is slippery.", vi: "An toàn: chai và ống phải sạch, nước phải uống được. Không dùng chung đầu ngậm. Nước đổ ra sàn dễ trơn trượt." }
          ], ideas: [0] },
          { pts: [
            { en: "In a group of three, decide how to use the measuring cylinder to mark a volume scale on the bottle, from bottom to top.", vi: "Nhóm ba người bàn cách dùng ống đong để vạch thang đo thể tích lên chai, từ đáy lên miệng." },
            { en: "Fill the bottle to the top with water and put the lid on. Half fill the bowl with water.", vi: "Đổ đầy nước vào chai rồi đậy nắp. Đổ nước vào chậu khoảng một nửa." },
            { en: "Hold the bottle upside down in the bowl and carefully take off the lid: ==the water stays in the bottle==.", vi: "Úp ngược chai trong chậu rồi cẩn thận mở nắp: ==nước vẫn ở nguyên trong chai==." }
          ], ideas: [1] },
          { fig: { svg: figBottle, caption: { en: "The bottle of water upside down in the bowl, with the tubing inside it", vi: "Chai nước úp ngược trong chậu, có ống mềm luồn vào" } } },
          { pts: [
            { en: "Slide the tubing into the bottle under the water. Take a deep breath, then breathe out ==as much as you can== through the tubing.", vi: "Luồn ống mềm vào chai dưới mặt nước. Hít thật sâu, rồi thở ra ==hết sức có thể== qua ống." },
            { en: "Your expired air pushes water out of the bottle. Read the volume of air on your scale.", vi: "Khí thở ra đẩy nước ra khỏi chai. Đọc thể tích không khí trên thang đo." },
            { en: "If there is time, repeat twice more and work out the mean. Use clean tubing for the next person, and record all results in a table.", vi: "Nếu còn thời gian, làm thêm hai lần rồi tính giá trị trung bình. Thay ống sạch cho người tiếp theo, ghi mọi kết quả vào bảng." }
          ], ideas: [2] },
          { pts: [
            { en: "The book asks you to look for patterns: is the volume linked to a person's size? Does playing a wind instrument make a difference?", vi: "Sách yêu cầu tìm quy luật: thể tích có liên quan đến kích thước cơ thể không? Chơi nhạc cụ hơi có tạo khác biệt không?" }
          ], ideas: [3] },
          { q: [
            { en: "1  Share your results with the class. Can you see any patterns – for example with size, or with playing a wind instrument?", vi: "1  Chia sẻ kết quả với cả lớp. Em có thấy quy luật nào không – ví dụ theo kích thước, hay theo việc chơi nhạc cụ hơi?" },
            { en: "2  Plan an experiment to test this hypothesis: people who play the trombone can breathe out more air in one breath than people who play the violin.", vi: "2  Lập kế hoạch thí nghiệm kiểm tra giả thuyết: người chơi kèn trombone thở ra được nhiều không khí trong một hơi hơn người chơi violin." }
          ] },
          { h: { en: "Activity: What happens when you breathe in?", vi: "Hoạt động: Điều gì xảy ra khi em hít vào?" } },
          { key: { en: "Sit quietly, close your eyes and notice your **breathing**.", vi: "Ngồi yên, nhắm mắt và chú ý đến **sự thở (breathing)** của em." }, ideas: [4] },
          { pts: [
            { en: "Put a hand just below your ribs and breathe in deeply. You may feel your ribs move upwards – and something move inwards.", vi: "Đặt tay ngay dưới xương sườn rồi hít thật sâu. Em có thể thấy xương sườn nâng lên – và một thứ gì đó chuyển động vào trong." }
          ], ideas: [4] },
          { h: { en: "Breathing", vi: "Sự thở" } },
          { key: { en: "Breathing uses the ribs, the muscles between them and the diaphragm. ==A smaller volume gives a gas a higher pressure==.", vi: "Sự thở dùng xương sườn, cơ giữa các xương sườn và cơ hoành. ==Thể tích nhỏ đi thì áp suất chất khí tăng lên==." }, ideas: [5] },
          { pts: [
            { en: "Look back at the diagram in Topic 1.1. Find the ribs, the **intercostal muscles** between them and the **diaphragm**.", vi: "Xem lại sơ đồ ở Bài 1.1. Tìm xương sườn, **cơ liên sườn (intercostal muscles)** giữa chúng và **cơ hoành (diaphragm)**." },
            { en: "Air is a gas. When the volume of its container gets smaller, its pressure increases (more in Topic 3.6).", vi: "Không khí là chất khí. Khi thể tích bình chứa nhỏ đi, áp suất của nó tăng lên (xem thêm Bài 3.6)." }
          ], ideas: [5] },
          { h: { en: "When you breathe in", vi: "Khi em hít vào" } },
          { pts: [
            { en: "The intercostal muscles **contract** (get shorter). This ==pulls the ribs upwards and outwards==.", vi: "Cơ liên sườn **co (contract)** (ngắn lại). Điều này ==kéo xương sườn lên trên và ra ngoài==." },
            { en: "The muscles of the diaphragm contract too. This ==pulls the diaphragm downwards==.", vi: "Các cơ của cơ hoành cũng co. Điều này ==kéo cơ hoành xuống dưới==." }
          ], ideas: [6] },
          { fig: { svg: figIn, caption: { en: "Breathing in: the ribs move up and out and the diaphragm flattens", vi: "Hít vào: xương sườn nâng lên, mở ra và cơ hoành phẳng xuống" } } },
          { pts: [
            { en: "Together these two movements make more space in the chest cavity: its ==volume increases==.", vi: "Hai chuyển động này cùng tạo thêm chỗ trong lồng ngực: ==thể tích tăng==." },
            { en: "So the pressure inside the chest cavity and lungs falls, and air moves down the trachea into the lungs to fill the extra space.", vi: "Vì vậy áp suất trong lồng ngực và phổi giảm, không khí đi xuống khí quản vào phổi lấp chỗ trống." }
          ], ideas: [7] },
          { h: { en: "When you breathe out", vi: "Khi em thở ra" } },
          { pts: [
            { en: "The intercostal muscles **relax** (go back to their normal length), so the ribs drop down to their natural position.", vi: "Cơ liên sườn **giãn (relax)** (trở lại độ dài bình thường), nên xương sườn hạ xuống vị trí tự nhiên." },
            { en: "The diaphragm muscles relax, so the diaphragm goes back to its normal ==domed shape==.", vi: "Các cơ của cơ hoành giãn, nên cơ hoành trở lại ==hình vòm== bình thường." }
          ], ideas: [8] },
          { fig: { svg: figOut, caption: { en: "Breathing out: the ribs drop and the diaphragm is domed again", vi: "Thở ra: xương sườn hạ xuống và cơ hoành lại có hình vòm" } } },
          { pts: [
            { en: "Now there is less space in the chest cavity: its ==volume decreases==.", vi: "Giờ lồng ngực ít chỗ hơn: ==thể tích giảm==." },
            { en: "The pressure rises, so air is squeezed out of the lungs.", vi: "Áp suất tăng lên, nên không khí bị ép ra khỏi phổi." }
          ], ideas: [9] },
          { h: { en: "Think like a scientist: Using a model to represent breathing movements", vi: "Tư duy như nhà khoa học: Dùng mô hình mô phỏng các cử động thở" } },
          { key: { en: "A syringe, a balloon and a rubber bung make ==a model of breathing movements==.", vi: "Một ống tiêm, một quả bóng bay và một nút cao su tạo thành ==mô hình các cử động thở==." }, ideas: [10] },
          { fig: { svg: figSyringe, caption: { en: "The model: a balloon inside a syringe with its end cut off", vi: "Mô hình: quả bóng bay trong ống tiêm đã cắt đầu" } } },
          { pts: [
            { en: "Set up the apparatus as in the diagram (your teacher may do this).", vi: "Lắp dụng cụ như hình (giáo viên có thể làm giúp)." },
            { en: "Pull the plunger out carefully and steadily, and note what happens. Then push it back in and note what happens.", vi: "Kéo pít-tông ra từ từ, đều tay và ghi lại điều xảy ra. Rồi đẩy nó vào lại và ghi lại điều xảy ra." }
          ], ideas: [10] },
          { q: [
            { en: "1  Which parts of the model stand for the lungs, the trachea, the diaphragm and the rib cage?", vi: "1  Bộ phận nào của mô hình thay cho phổi, khí quản, cơ hoành và lồng ngực?" },
            { en: "2  Explain why the balloon inflates when you pull the plunger out.", vi: "2  Giải thích vì sao bóng phồng lên khi em kéo pít-tông ra." },
            { en: "3  Explain how pulling the plunger out is like what happens in your body when you breathe in.", vi: "3  Giải thích việc kéo pít-tông ra giống điều xảy ra trong cơ thể khi em hít vào như thế nào." },
            { en: "4  Describe **one** way in which the model is not quite like breathing in.", vi: "4  Nêu **một** điểm mô hình chưa giống hoàn toàn với việc hít vào." }
          ] },
          { q: [
            { en: "1  Copy the table and fill it in with contract or relax. Rows: breathing in, breathing out. Columns: what the diaphragm muscles do; what the intercostal muscles do.", vi: "1  Kẻ bảng và điền contract hoặc relax. Hàng: hít vào, thở ra. Cột: cơ của cơ hoành làm gì; cơ liên sườn làm gì." },
            { en: "2  Complete, using decrease, increase, into or out of: When we breathe in, the muscles … the volume of the chest, so air moves … the lungs. When we breathe out, the muscles … the volume of the chest, so air moves … the lungs.", vi: "2  Hoàn thành, dùng decrease, increase, into hoặc out of: Khi hít vào, các cơ … thể tích lồng ngực, nên không khí đi … phổi. Khi thở ra, các cơ … thể tích lồng ngực, nên không khí đi … phổi." }
          ] }
        ],
        extend: [
          { src: 0, icon: "🎈", tag: { en: "Your body", vi: "Cơ thể em" }, q: { en: "How much air can an adult breathe out in one big breath?", vi: "Người lớn thở ra hết sức được bao nhiêu không khí?" }, a: { en: "About ==3–5 litres== (the vital capacity). In a normal, quiet breath only about 0.5 litres goes in and out.", vi: "Khoảng ==3–5 lít== (dung tích sống). Mỗi hơi thở bình thường chỉ khoảng 0.5 lít vào ra." } },
          { src: 1, icon: "🏃", tag: { en: "Exercise", vi: "Vận động" }, q: { en: "How fast do we breathe?", vi: "Ta thở nhanh đến mức nào?" }, a: { en: "At rest, about ==12–20 breaths a minute==. When you run, you breathe faster and each breath is deeper.", vi: "Khi nghỉ, khoảng ==12–20 lần mỗi phút==. Khi chạy, ta thở nhanh hơn và mỗi hơi sâu hơn." } },
          { src: 2, icon: "😮", tag: { en: "Your body", vi: "Cơ thể em" }, q: { en: "What makes a hiccup?", vi: "Nấc cụt do đâu?" }, a: { en: "The diaphragm ==suddenly contracts on its own==. Air rushes in and the vocal cords snap shut, making the 'hic' sound.", vi: "Cơ hoành ==bất chợt co thắt ngoài ý muốn==. Không khí bị hút vào nhanh và dây thanh âm đóng lại, tạo tiếng “hức”." } },
          { src: 3, icon: "🏥", tag: { en: "Health", vi: "Sức khỏe" }, q: { en: "What is the toy-like tube with balls that patients breathe into?", vi: "Dụng cụ có bóng nhỏ trong ống mà bệnh nhân thở vào là gì?" }, a: { en: "A breathing trainer. After an operation, patients ==practise deep breaths== by making the little balls rise in the tubes.", vi: "Dụng cụ tập thở. Sau phẫu thuật, bệnh nhân ==luyện hít sâu== bằng cách làm các quả bóng nhỏ trong ống nâng lên." } }
        ]
      },
      "1.4": {
        defs: {
          "glucose": { en: "a kind of sugar that carbohydrates are broken down to; cells get their energy from it", vi: "một loại đường do carbohydrate phân giải ra; tế bào lấy năng lượng từ nó" },
          "mitochondria": { en: "tiny structures inside cells where aerobic respiration releases energy from glucose (one is a mitochondrion)", vi: "các cấu trúc rất nhỏ trong tế bào, nơi hô hấp hiếu khí giải phóng năng lượng từ glucose (một cái là mitochondrion)" },
          "thermogram": { en: "a picture that uses colours to show the temperatures of objects", vi: "ảnh dùng màu sắc để cho biết nhiệt độ của các vật" }
        },
        blocks: [
          { h: { en: "Getting started", vi: "Khởi động" } },
          { q: [ { en: "Think back to energy in Stage 7. With a partner: what has to happen to energy to make something happen? Give some examples.", vi: "Nhớ lại phần năng lượng ở lớp 7. Cùng bạn: năng lượng phải thế nào thì mới làm cho một việc xảy ra? Hãy nêu vài ví dụ." } ] },
          { h: { en: "Using energy to stay alive", vi: "Dùng năng lượng để sống" } },
          { key: { en: "Our bodies need energy ==all the time, for many different jobs==.", vi: "Cơ thể ta cần năng lượng ==mọi lúc, cho rất nhiều việc khác nhau==." }, ideas: [0] },
          { pts: [
            { en: "We use energy to move around.", vi: "Ta dùng năng lượng để di chuyển." },
            { en: "We use energy to send electrical impulses along neurones.", vi: "Ta dùng năng lượng để gửi xung điện dọc các nơ-ron." },
            { en: "We use energy to keep our bodies warm when it is cold.", vi: "Ta dùng năng lượng để giữ ấm cơ thể khi trời lạnh." }
          ], ideas: [0] },
          { pts: [
            { en: "==All our energy comes from the food we eat==. Carbohydrates are especially good at giving us energy.", vi: "==Mọi năng lượng của ta đều đến từ thức ăn==. Carbohydrate đặc biệt tốt để cung cấp năng lượng." }
          ], ideas: [1] },
          { pts: [
            { en: "The digestive system breaks carbohydrates down to a sugar called **glucose**.", vi: "Hệ tiêu hóa phân giải carbohydrate thành một loại đường gọi là **glucose**." },
            { en: "Glucose goes into the blood, and the blood delivers it to every cell. The cells use it to get the energy they need.", vi: "Glucose đi vào máu, và máu đưa nó đến mọi tế bào. Tế bào dùng nó để lấy năng lượng cần thiết." }
          ], ideas: [2] },
          { h: { en: "Releasing energy from glucose", vi: "Giải phóng năng lượng từ glucose" } },
          { key: { en: "Glucose is an ==energy store==: the energy is locked inside it and must be released before cells can use it.", vi: "Glucose là một ==kho dự trữ năng lượng==: năng lượng bị khóa bên trong, phải được giải phóng thì tế bào mới dùng được." }, ideas: [3] },
          { pts: [
            { en: "To do anything, energy must be changed from one type to another, or transferred.", vi: "Để làm được việc gì, năng lượng phải được chuyển từ dạng này sang dạng khác, hoặc được truyền đi." }
          ], ideas: [3] },
          { pts: [
            { en: "The energy is released by tiny structures inside cells called **mitochondria**. Most cells contain many of them.", vi: "Năng lượng được giải phóng bởi những cấu trúc rất nhỏ trong tế bào gọi là **ti thể (mitochondria)**. Phần lớn tế bào có rất nhiều ti thể." }
          ], ideas: [4] },
          { pts: [
            { en: "Mitochondria carry out aerobic respiration. ==Aerobic means it uses oxygen== from the air.", vi: "Ti thể thực hiện hô hấp hiếu khí. ==Hiếu khí nghĩa là dùng oxygen== lấy từ không khí." },
            { en: "The word equation: ==glucose + oxygen → carbon dioxide + water==", vi: "Phương trình chữ: ==glucose + oxygen → carbon dioxide + water== (nước)" }
          ], ideas: [5] },
          { fig: { svg: figMito, caption: { en: "Energy is released from glucose inside mitochondria", vi: "Năng lượng được giải phóng từ glucose trong ti thể" } } },
          { pts: [
            { en: "In this reaction only some of the energy in glucose is released, in a very controlled way: ==a little at a time, just enough for the cell's needs==.", vi: "Trong phản ứng này chỉ một phần năng lượng của glucose được giải phóng, rất có kiểm soát: ==mỗi lần một ít, vừa đủ cho nhu cầu của tế bào==." }
          ], ideas: [6] },
          { q: [
            { en: "1  Neurones contain more mitochondria than cheek cells. Suggest why.", vi: "1  Nơ-ron chứa nhiều ti thể hơn tế bào má. Hãy gợi ý lí do." },
            { en: "2  Look at the word equation. a What are the reactants? b What are the products?", vi: "2  Xem phương trình chữ. a Các chất phản ứng là gì? b Các sản phẩm là gì?" },
            { en: "3  Use the equation to explain why the air you breathe out contains more carbon dioxide than the air you breathe in.", vi: "3  Dùng phương trình để giải thích vì sao khí thở ra chứa nhiều carbon dioxide hơn khí hít vào." }
          ] },
          { h: { en: "Respiration and heat production", vi: "Hô hấp và sự sinh nhiệt" } },
          { key: { en: "Every time energy is transferred or transformed, ==some of it becomes heat==.", vi: "Mỗi lần năng lượng được truyền hay chuyển hóa, ==một phần biến thành nhiệt==." }, ideas: [7] },
          { pts: [
            { en: "In respiration, chemical energy stored in glucose is passed to other substances that cells can use.", vi: "Trong hô hấp, năng lượng hóa học dự trữ trong glucose được chuyển sang các chất khác mà tế bào dùng được." },
            { en: "Some of the energy turns into heat, so ==respiring cells are a little warmer than their surroundings==.", vi: "Một phần năng lượng biến thành nhiệt, nên ==tế bào đang hô hấp ấm hơn môi trường xung quanh một chút==." }
          ], ideas: [7] },
          { h: { en: "Think like a scientist: Investigating respiration in peas", vi: "Tư duy như nhà khoa học: Tìm hiểu sự hô hấp ở hạt đậu" } },
          { key: { en: "All living things need energy, so ==all living things respire – even seeds==.", vi: "Mọi sinh vật đều cần năng lượng, nên ==mọi sinh vật đều hô hấp – kể cả hạt==." }, ideas: [8] },
          { pts: [
            { en: "Seeds respire especially fast while they germinate, because germinating needs a lot of energy.", vi: "Hạt hô hấp đặc biệt nhanh khi đang nảy mầm, vì nảy mầm cần rất nhiều năng lượng." },
            { en: "Soaking pea seeds in water for about an hour makes them start to germinate.", vi: "Ngâm hạt đậu trong nước khoảng một giờ sẽ làm chúng bắt đầu nảy mầm." },
            { en: "You need two thermometers, cotton wool, two flasks, insulating material, dead peas and the same number of live, germinating peas.", vi: "Cần hai nhiệt kế, bông gòn, hai bình, vật liệu cách nhiệt, đậu chết và cùng số lượng đậu sống đang nảy mầm." }
          ], ideas: [8] },
          { fig: { svg: figPeas, caption: { en: "Two flasks set up the same way: one with dead peas, one with live, germinating peas", vi: "Hai bình lắp giống nhau: một bình đậu chết, một bình đậu sống đang nảy mầm" } } },
          { pts: [
            { en: "Make everything the same in both flasks. ==The only difference: dead peas in one, live germinating peas in the other==.", vi: "Làm mọi thứ ở hai bình giống nhau. ==Khác biệt duy nhất: một bình đậu chết, bình kia đậu sống đang nảy mầm==." },
            { en: "Measure the temperature in each flask, then again at regular times (e.g. every hour of the school day). Record it in a results chart.", vi: "Đo nhiệt độ mỗi bình, rồi đo lại đều đặn (ví dụ mỗi giờ trong ngày học). Ghi vào bảng kết quả." },
            { en: "Draw a line graph: time in hours across, temperature in °C up. Live peas as neat crosses (×), dead peas as circled dots (⊙).", vi: "Vẽ đồ thị đường: thời gian (giờ) ở trục ngang, nhiệt độ (°C) ở trục đứng. Đậu sống đánh dấu ×, đậu chết đánh dấu ⊙." },
            { en: "Join the points of each set with ruled straight lines.", vi: "Nối các điểm của mỗi loại đậu bằng các đoạn thẳng kẻ thước." }
          ], ideas: [9] },
          { q: [
            { en: "1  Which variable did you change? 2  Which variables did you keep the same? 3  Which variable did you measure?", vi: "1  Em đã thay đổi biến nào? 2  Em giữ nguyên những biến nào? 3  Em đã đo biến nào?" },
            { en: "4  Suggest an explanation for your results.", vi: "4  Hãy gợi ý cách giải thích kết quả." },
            { en: "5  Would your results be exactly the same if you did it again? Explain. 6  Suggest improvements, and say why each would help.", vi: "5  Nếu làm lại, kết quả có giống hệt không? Giải thích. 6  Đề xuất cải tiến và nói vì sao mỗi cải tiến có ích." }
          ] },
          { h: { en: "Activity: Thinking about a thermogram", vi: "Hoạt động: Suy nghĩ về một ảnh nhiệt" } },
          { key: { en: "A **thermogram** shows ==temperature as colour==.", vi: "**Ảnh nhiệt (thermogram)** thể hiện ==nhiệt độ bằng màu sắc==." }, ideas: [10] },
          { pts: [
            { en: "The book shows a thermogram of a woman working at her computer. Its colour scale runs from 20.3 °C to 40.3 °C.", vi: "Sách có ảnh nhiệt một người phụ nữ đang làm việc bên máy tính. Thang màu đi từ 20.3 °C đến 40.3 °C." }
          ], ideas: [10] },
          { q: [
            { en: "In a group of three: 1  Which object is hottest? Can you suggest why? 2  About what temperature is most of the woman's body? 3  Explain why her body is warmer than the chair she sits on.", vi: "Nhóm ba người: 1  Vật nào nóng nhất? Em gợi ý được lí do không? 2  Phần lớn cơ thể người phụ nữ khoảng bao nhiêu độ? 3  Giải thích vì sao cơ thể cô ấy ấm hơn chiếc ghế cô ngồi." }
          ] },
          { h: { en: "Activity: Explaining the difference between breathing and respiration", vi: "Hoạt động: Giải thích sự khác nhau giữa sự thở và hô hấp tế bào" } },
          { key: { en: "Many people think breathing and respiration are the same thing. ==They are not==.", vi: "Nhiều người nghĩ sự thở và hô hấp tế bào là một. ==Thực ra không phải==." }, ideas: [11] },
          { pts: [
            { en: "In a group of three, think about what each word means (look back at Topic 1.3 for breathing).", vi: "Nhóm ba người, suy nghĩ về nghĩa của mỗi từ (xem lại Bài 1.3 về sự thở)." },
            { en: "Explain the difference to someone else with a poster, a slide presentation or an illustrated talk. Share out the tasks.", vi: "Giải thích sự khác nhau cho người khác bằng áp phích, bài trình chiếu hoặc bài nói có minh họa. Chia việc cho nhau." }
          ], ideas: [11] },
          { q: [ { en: "Did working out the explanation yourselves help you understand it, or would being told by your teacher have been better? Why?", vi: "Tự tìm cách giải thích có giúp em hiểu hơn không, hay được giáo viên nói luôn thì tốt hơn? Vì sao?" } ] }
        ],
        extend: [
          { src: 0, icon: "🥶", tag: { en: "Your body", vi: "Cơ thể em" }, q: { en: "Why do we shiver when we are cold?", vi: "Vì sao ta run khi lạnh?" }, a: { en: "Body temperature is about 37 °C, and heat from respiration keeps it steady. When you shiver, ==muscles contract again and again==, respire faster and make extra heat.", vi: "Thân nhiệt khoảng 37 °C, nhiệt từ hô hấp giữ nó ổn định. Khi run, ==các cơ co liên tục==, hô hấp nhanh hơn và sinh thêm nhiệt." } },
          { src: 1, icon: "🏃", tag: { en: "Exercise", vi: "Vận động" }, q: { en: "Can muscles respire without oxygen?", vi: "Cơ có hô hấp được khi thiếu oxygen không?" }, a: { en: "For a short time, yes. In a sprint, muscles may run short of oxygen and use ==anaerobic respiration==, which makes lactic acid and tires the muscles.", vi: "Trong thời gian ngắn thì có. Khi chạy nước rút, cơ có thể thiếu oxygen và dùng ==hô hấp kị khí==, tạo ra lactic acid làm cơ mỏi." } },
          { src: 2, icon: "🌾", tag: { en: "Microbes", vi: "Vi sinh vật" }, q: { en: "Why is a compost heap warm inside?", vi: "Vì sao bên trong đống ủ phân lại ấm?" }, a: { en: "Huge numbers of microorganisms in it are ==respiring and releasing heat== – the same reason a heap of straw feels warm.", vi: "Vô số vi sinh vật trong đó đang ==hô hấp và tỏa nhiệt== – cũng như đống rơm ủ sờ vào thấy ấm." } },
          { src: 3, icon: "❤️", tag: { en: "Your body", vi: "Cơ thể em" }, q: { en: "Which cells have the most mitochondria?", vi: "Tế bào nào có nhiều ti thể nhất?" }, a: { en: "Heart muscle cells work non-stop, so they are packed with mitochondria – up to ==about a third of the cell's volume==.", vi: "Tế bào cơ tim làm việc không nghỉ nên có rất nhiều ti thể – có thể chiếm ==khoảng một phần ba thể tích tế bào==." } }
        ]
      },
      "1.5": {
        defs: {
          "blood plasma": { en: "the liquid part of the blood: very pale yellow and mostly water", vi: "phần lỏng của máu: màu vàng rất nhạt, chủ yếu là nước" },
          "red blood cells": { en: "blood cells with no nucleus, full of haemoglobin, that carry oxygen", vi: "tế bào máu không có nhân, chứa đầy hemoglobin, chở oxygen" },
          "white blood cells": { en: "blood cells with a nucleus that help to defend the body against pathogens", vi: "tế bào máu có nhân, giúp bảo vệ cơ thể chống lại mầm bệnh" },
          "oxyhaemoglobin": { en: "the bright red compound formed when oxygen combines with haemoglobin", vi: "hợp chất đỏ tươi tạo thành khi oxygen kết hợp với hemoglobin" },
          "pathogens": { en: "bacteria and viruses that can cause illness when they get into the body", vi: "vi khuẩn và virus có thể gây bệnh khi vào cơ thể" },
          "antibodies": { en: "chemicals made by some white blood cells that stick to pathogens; each kind fits one kind of pathogen", vi: "các chất do một số bạch cầu tạo ra, bám vào mầm bệnh; mỗi loại hợp với một loại mầm bệnh" }
        },
        blocks: [
          { h: { en: "Getting started", vi: "Khởi động" } },
          { q: [ { en: "With a partner: What do red blood cells look like? What is their function? How do their features help them do this job?", vi: "Cùng bạn: Hồng cầu trông như thế nào? Chức năng của chúng là gì? Đặc điểm của chúng giúp làm việc đó ra sao?" } ] },
          { h: { en: "Delivering the requirements for respiration in cells", vi: "Cung cấp những gì tế bào cần để hô hấp" } },
          { key: { en: "The blood ==brings glucose and oxygen== to every cell and ==takes away carbon dioxide and water==.", vi: "Máu ==mang glucose và oxygen== đến mọi tế bào và ==mang carbon dioxide và nước đi==." }, ideas: [0] },
          { pts: [
            { en: "Each cell gets its energy from respiration, which happens in the mitochondria: glucose + oxygen → carbon dioxide + water.", vi: "Mỗi tế bào lấy năng lượng nhờ hô hấp diễn ra trong ti thể: glucose + oxygen → carbon dioxide + water." },
            { en: "So every cell needs a good supply of glucose and oxygen, and its carbon dioxide and water must be removed.", vi: "Vì vậy mọi tế bào cần được cung cấp đủ glucose và oxygen, còn carbon dioxide và nước nó tạo ra phải được mang đi." },
            { en: "Blood moves round the body inside blood vessels. The heart pumps all the time to keep it moving.", vi: "Máu di chuyển khắp cơ thể trong các mạch máu. Tim bơm liên tục để máu luôn lưu thông." }
          ], ideas: [0] },
          { h: { en: "What is blood?", vi: "Máu là gì?" } },
          { key: { en: "Blood looks like a red liquid, but under a microscope it is ==cells floating in a pale liquid==.", vi: "Máu trông như chất lỏng màu đỏ, nhưng dưới kính hiển vi là ==các tế bào trôi nổi trong một chất lỏng màu nhạt==." }, ideas: [1] },
          { fig: { svg: figBlood, caption: { en: "Blood seen through a microscope (a stain has been added so the cells show up clearly)", vi: "Máu nhìn qua kính hiển vi (đã nhuộm màu để thấy rõ tế bào)" }, wide: true } },
          { pts: [
            { en: "The liquid part is **blood plasma**. It is not red at all, but a very, very pale yellow.", vi: "Phần lỏng là **huyết tương (blood plasma)**. Nó không hề đỏ mà có màu vàng rất, rất nhạt." }
          ], ideas: [1] },
          { pts: [
            { en: "Blood looks red because it contains a lot of **red blood cells**. Most of the cells in blood are red blood cells.", vi: "Máu có màu đỏ vì chứa rất nhiều **hồng cầu (red blood cells)**. Phần lớn tế bào trong máu là hồng cầu." },
            { en: "An adult has ==at least 20 trillion== red blood cells – about ==five million in every 1 cm³== of blood.", vi: "Một người lớn có ==ít nhất 20 nghìn tỉ== hồng cầu – khoảng ==năm triệu trong mỗi 1 cm³== máu." }
          ], ideas: [2] },
          { pts: [
            { en: "There are not many **white blood cells**, but some are a lot bigger than red blood cells.", vi: "**Bạch cầu (white blood cells)** không nhiều, nhưng một số to hơn hồng cầu khá nhiều." },
            { en: "In the photo they are not white, because of the stain. Their dark purple parts are ==nuclei – red blood cells have none==.", vi: "Trong ảnh chúng không trắng vì đã được nhuộm. Phần tím đậm là ==nhân – hồng cầu thì không có nhân==." }
          ], ideas: [3] },
          { q: [
            { en: "1  Look at the picture of blood under a microscope. About how many times more red blood cells are there than white blood cells?", vi: "1  Xem hình máu dưới kính hiển vi. Số hồng cầu nhiều gấp khoảng bao nhiêu lần số bạch cầu?" },
            { en: "2  The book shows a red and a white blood cell under an electron microscope. What differences can you see?", vi: "2  Sách có ảnh một hồng cầu và một bạch cầu chụp bằng kính hiển vi điện tử. Em thấy chúng khác nhau thế nào?" }
          ] },
          { h: { en: "Plasma", vi: "Huyết tương" } },
          { key: { en: "Plasma is ==mostly water==, and it carries the blood cells and many dissolved substances.", vi: "Huyết tương ==chủ yếu là nước==, nó chở các tế bào máu và nhiều chất hòa tan." }, ideas: [4] },
          { pts: [
            { en: "Red and white blood cells are carried round the body in the plasma.", vi: "Hồng cầu và bạch cầu được huyết tương chở đi khắp cơ thể." },
            { en: "Glucose dissolved in plasma travels from the digestive system to every cell.", vi: "Glucose hòa tan trong huyết tương đi từ hệ tiêu hóa đến mọi tế bào." },
            { en: "Carbon dioxide made by respiration dissolves in plasma. In the lungs it diffuses out and leaves in your expired air.", vi: "Carbon dioxide do hô hấp tạo ra hòa tan vào huyết tương. Ở phổi, nó khuếch tán ra và theo khí thở ra ra ngoài." }
          ], ideas: [4] },
          { h: { en: "Red blood cells", vi: "Hồng cầu" } },
          { key: { en: "Red blood cells are unusual: ==no nucleus, no mitochondria==, and full of the red pigment haemoglobin.", vi: "Hồng cầu rất đặc biệt: ==không nhân, không ti thể==, và chứa đầy sắc tố đỏ hemoglobin." }, ideas: [5] },
          { fig: { svg: figRbc, caption: { en: "A red blood cell", vi: "Một hồng cầu" } } },
          { pts: [
            { en: "Stage 7 showed that the structure of a red blood cell suits its function. Now we look more closely.", vi: "Ở lớp 7 ta đã thấy cấu tạo của hồng cầu phù hợp với chức năng. Giờ ta xem kĩ hơn." },
            { en: "Haemoglobin is what makes blood look red.", vi: "Chính hemoglobin làm cho máu có màu đỏ." }
          ], ideas: [5] },
          { pts: [
            { en: "In the capillaries next to the alveoli, oxygen diffuses from the air into the blood, then into the red blood cells.", vi: "Ở mao mạch cạnh phế nang, oxygen khuếch tán từ không khí vào máu, rồi vào hồng cầu." },
            { en: "There it combines with haemoglobin to make a very bright red compound, **oxyhaemoglobin**.", vi: "Tại đó nó kết hợp với hemoglobin tạo thành hợp chất đỏ tươi là **oxyhemoglobin (oxyhaemoglobin)**." }
          ], ideas: [6] },
          { pts: [
            { en: "As the blood passes respiring cells, the oxyhaemoglobin ==lets go of its oxygen== and gives it to the cells.", vi: "Khi máu đi qua các tế bào đang hô hấp, oxyhemoglobin ==nhả oxygen== cho các tế bào." },
            { en: "The blood, now with little oxygen, travels back to the lungs to collect more.", vi: "Máu lúc này còn ít oxygen trở về phổi để nhận thêm." }
          ], ideas: [7] },
          { fig: { svg: figLoop, caption: { en: "How oxygen is transported around the body", vi: "Oxygen được vận chuyển khắp cơ thể như thế nào" }, wide: true } },
          { pts: [
            { en: "No nucleus: scientists think this ==makes more room for haemoglobin==.", vi: "Không có nhân: các nhà khoa học cho rằng điều này ==tạo thêm chỗ cho hemoglobin==." },
            { en: "No mitochondria: this stops the cells using up the oxygen themselves instead of delivering it.", vi: "Không có ti thể: điều này giúp hồng cầu không tự dùng hết oxygen thay vì đem giao đi." },
            { en: "They are ==much smaller than most body cells==, so they squeeze through tiny capillaries close to the alveoli and to respiring cells.", vi: "Chúng ==nhỏ hơn hầu hết tế bào cơ thể==, nên lách qua được các mao mạch li ti, đến sát phế nang và các tế bào đang hô hấp." }
          ], ideas: [8] },
          { q: [ { en: "3  Explain why red blood cells might use up oxygen if they had mitochondria.", vi: "3  Giải thích vì sao hồng cầu có thể dùng hết oxygen nếu chúng có ti thể." } ] },
          { h: { en: "White blood cells", vi: "Bạch cầu" } },
          { key: { en: "White blood cells ==defend us against pathogens==.", vi: "Bạch cầu ==bảo vệ ta chống lại mầm bệnh==." }, ideas: [9] },
          { pts: [
            { en: "They are easy to tell apart from red blood cells: they always have a nucleus. Some kinds, but not all, are larger.", vi: "Chúng dễ phân biệt với hồng cầu: luôn có nhân. Một số loại, không phải tất cả, to hơn hồng cầu." },
            { en: "Some bacteria and viruses cause illness if they get into the body. They are called **pathogens**.", vi: "Một số vi khuẩn và virus gây bệnh khi vào cơ thể. Chúng được gọi là **mầm bệnh (pathogens)**." }
          ], ideas: [9] },
          { pts: [
            { en: "Some white blood cells change shape, pushing out 'fingers' of cytoplasm to ==capture a pathogen==.", vi: "Một số bạch cầu đổi hình dạng, vươn tế bào chất thành những “ngón tay” để ==bắt mầm bệnh==." },
            { en: "Then the white blood cell makes chemicals that kill and digest the pathogen.", vi: "Sau đó bạch cầu tiết ra các chất giết và tiêu hóa mầm bệnh." }
          ], ideas: [10] },
          { fig: { svg: figEngulf, caption: { en: "A white blood cell captures a pathogen", vi: "Một bạch cầu bắt giữ mầm bệnh" } } },
          { pts: [
            { en: "Other white blood cells make chemicals called **antibodies** (drawn as little Y-shapes). Each kind of pathogen needs its own kind.", vi: "Các bạch cầu khác tạo ra các chất gọi là **kháng thể (antibodies)** (vẽ thành hình chữ Y nhỏ). Mỗi loại mầm bệnh cần một loại kháng thể riêng." },
            { en: "Antibodies stick to the pathogen. Sometimes they kill it; sometimes they ==glue many pathogens together== so they cannot move.", vi: "Kháng thể bám vào mầm bệnh. Đôi khi chúng giết mầm bệnh; đôi khi chúng ==dính nhiều mầm bệnh lại với nhau== khiến chúng không di chuyển được." },
            { en: "That makes it easy for other white blood cells to capture and kill them.", vi: "Nhờ vậy các bạch cầu khác dễ dàng bắt và giết chúng." }
          ], ideas: [11] },
          { fig: { svg: figAntibody, caption: { en: "How antibodies help to destroy bacteria", vi: "Kháng thể giúp tiêu diệt vi khuẩn như thế nào" }, wide: true } },
          { h: { en: "Activity: Making a picture of blood", vi: "Hoạt động: Làm bức tranh về máu" } },
          { pts: [
            { en: "In a pair or small group, use plain paper, red card, white card, scissors and glue to show blood as it looks under a microscope.", vi: "Theo cặp hoặc nhóm nhỏ, dùng giấy trắng, bìa đỏ, bìa trắng, kéo và keo để làm hình máu như nhìn qua kính hiển vi." },
            { en: "Cut red blood cells from red card and white blood cells from white card (draw a nucleus in each). Think how many of each you need.", vi: "Cắt hồng cầu từ bìa đỏ và bạch cầu từ bìa trắng (vẽ nhân vào mỗi cái). Nghĩ xem cần bao nhiêu mỗi loại." },
            { en: "Stick them on the paper, which stands for the plasma, and add labels – including the blood plasma.", vi: "Dán chúng lên giấy – tờ giấy thay cho huyết tương – rồi thêm chú thích, nhớ ghi cả huyết tương." }
          ], ideas: [1, 2, 3] },
          { q: [
            { en: "4  Copy and complete a table with the columns: component of blood, appearance, function. Rows: red blood cell, white blood cell, plasma.", vi: "4  Kẻ và hoàn thành bảng có các cột: thành phần của máu, hình dạng bên ngoài, chức năng. Hàng: hồng cầu, bạch cầu, huyết tương." },
            { en: "5  Name **three** things that are transported in blood plasma.", vi: "5  Kể tên **ba** thứ được vận chuyển trong huyết tương." }
          ] },
          { h: { en: "Project: Helping white blood cells to protect us from pathogens", vi: "Dự án: Giúp bạch cầu bảo vệ ta khỏi mầm bệnh" } },
          { pts: [
            { en: "Usually white blood cells destroy pathogens and we soon recover. But some pathogens cannot be destroyed in time – such as the rabies virus.", vi: "Thường thì bạch cầu tiêu diệt mầm bệnh và ta sớm khỏi. Nhưng có mầm bệnh không bị tiêu diệt kịp – như virus dại." },
            { en: "Without treatment, most people infected with rabies die: the body needs outside help to stop the virus spreading.", vi: "Không được điều trị, phần lớn người nhiễm virus dại sẽ tử vong: cơ thể cần trợ giúp từ bên ngoài để chặn virus lan rộng." },
            { en: "In a group, research one or two topics: what causes rabies, the first vaccine, how it spreads, prevention, treatment. Present a poster or talk.", vi: "Theo nhóm, tìm hiểu một hoặc hai chủ đề: nguyên nhân bệnh dại, vaccine đầu tiên, cách lây, phòng bệnh, điều trị. Trình bày bằng áp phích hoặc bài nói." }
          ], ideas: [9] },
          { q: [ { en: "Who discovered the cause of rabies, and when? Who made the first rabies vaccine, and how? How do people catch rabies, and how can they lower the risk? What should someone do after a bite from an animal with rabies?", vi: "Ai phát hiện nguyên nhân bệnh dại, khi nào? Ai làm ra vaccine dại đầu tiên, bằng cách nào? Người ta bị lây bệnh dại thế nào, và giảm nguy cơ ra sao? Bị con vật mắc bệnh dại cắn thì phải làm gì?" } ] }
        ],
        extend: [
          { src: 0, icon: "🦴", tag: { en: "Your body", vi: "Cơ thể em" }, q: { en: "How long does a red blood cell live?", vi: "Một hồng cầu sống được bao lâu?" }, a: { en: "About ==120 days==. New ones are made all the time in the bone marrow – about 2 million every second.", vi: "Khoảng ==120 ngày==. Tủy xương liên tục tạo hồng cầu mới – khoảng 2 triệu cái mỗi giây." } },
          { src: 1, icon: "🔴", tag: { en: "Shape", vi: "Hình dạng" }, q: { en: "What shape is a red blood cell from the side?", vi: "Nhìn nghiêng, hồng cầu có hình gì?" }, a: { en: "A disc that is ==dented in on both sides==. This shape gives a bigger surface, so oxygen diffuses in and out quickly.", vi: "Hình đĩa ==lõm ở cả hai mặt==. Hình dạng này làm tăng diện tích bề mặt để oxygen khuếch tán vào ra nhanh." } },
          { src: 2, icon: "⚠️", tag: { en: "Safety", vi: "An toàn" }, q: { en: "Why is burning charcoal in a closed room so dangerous?", vi: "Vì sao đốt than trong phòng kín rất nguy hiểm?" }, a: { en: "It makes carbon monoxide, which ==sticks to haemoglobin much more tightly than oxygen== – so the blood can no longer carry oxygen. Generators indoors are dangerous too.", vi: "Nó tạo ra carbon monoxide, chất ==bám vào hemoglobin chặt hơn oxygen nhiều lần== – nên máu không chở được oxygen. Chạy máy phát điện trong phòng kín cũng nguy hiểm." } },
          { src: 3, icon: "🧫", tag: { en: "Health", vi: "Sức khỏe" }, q: { en: "What does a blood count at the hospital tell the doctor?", vi: "Xét nghiệm công thức máu cho bác sĩ biết gì?" }, a: { en: "It counts the red and white blood cells. ==A high white cell count== often means the body is fighting an infection.", vi: "Nó đếm số hồng cầu và bạch cầu. ==Số bạch cầu tăng cao== thường cho thấy cơ thể đang chống lại nhiễm trùng." } }
        ]
      }
    }
  });
})();

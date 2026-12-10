// 📖 Book pages — Unit 4 Grouping and identifying organisms (Science 7). Format: BOOKPAGE_GUIDE.md
// Our own wording of Learner's Book pages 121–142; diagrams drawn for this game after the book's labelled diagrams and keys.
(function () {
  // ---------- small SVG helpers (plain shapes; every label is <text data-vi>) ----------
  var INK = "stroke=\"currentColor\"";
  function svg(vb, body) {
    return "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"" + vb + "\" font-family=\"sans-serif\" font-size=\"10\">" + body + "</svg>";
  }
  // a label: o.a = anchor (middle by default), o.w = bold, o.s = font size
  function t(x, y, en, vi, o) {
    o = o || {};
    return "<text x=\"" + x + "\" y=\"" + y + "\" text-anchor=\"" + (o.a || "middle") + "\" fill=\"currentColor\"" +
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
      t(tx, ty, en, vi, { a: anchor });
  }
  function el(cx, cy, rx, ry, fill, extra) {
    return "<ellipse cx=\"" + cx + "\" cy=\"" + cy + "\" rx=\"" + rx + "\" ry=\"" + ry + "\" fill=\"" + fill + "\" " + INK + " stroke-width=\"0.6\"" + (extra || "") + "/>";
  }
  var BOX = "#cfeaf2", CYTO = "#dbeaf7", NUC = "#7b5cb0", COAT = "#8fd3c4", CORE = "#f6c48b", RNA = "#b5461f", GREEN = "#5cb85c";
  // a question box of a key (centre cx, cy; 20 high)
  function box(cx, cy, w, en, vi, fill) {
    return "<rect x=\"" + (cx - w / 2) + "\" y=\"" + (cy - 10) + "\" width=\"" + w + "\" height=\"20\" rx=\"3\" fill=\"" + (fill || BOX) + "\" " + INK + " stroke-width=\"0.7\"/>" +
      t(cx, cy + 3.5, en, vi, { s: 9 });
  }
  function name(cx, cy, en, vi) { return t(cx, cy + 3.5, en, vi, { w: 1 }); }
  // a branch of a key from a parent box (px, bottom py) down to a child whose top is at cy, labelled Yes / No
  function br(px, py, cx, cy, yes) {
    var my = py + 6;
    return "<path d=\"M" + px + " " + py + " V" + my + " H" + cx + " V" + cy + "\" fill=\"none\" " + INK + " stroke-width=\"0.8\"/>" +
      "<path d=\"M" + (cx - 2.5) + " " + (cy - 4) + " L" + cx + " " + cy + " L" + (cx + 2.5) + " " + (cy - 4) + "\" fill=\"none\" " + INK + " stroke-width=\"0.8\"/>" +
      t(cx + 4, my + 11, yes ? "Yes" : "No", yes ? "Có" : "Không", { a: "start", s: 8 });
  }
  function arrow(x1, y1, x2, y2) {
    return "<line x1=\"" + x1 + "\" y1=\"" + y1 + "\" x2=\"" + x2 + "\" y2=\"" + y2 + "\" " + INK + " stroke-width=\"0.9\"/>" +
      "<circle cx=\"" + x2 + "\" cy=\"" + y2 + "\" r=\"1.8\" fill=\"currentColor\"/>";
  }

  // ---------- 4.1 ----------
  var figSeven = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 340 200\" font-family=\"sans-serif\" font-size=\"10\"><defs><linearGradient id=\"u4pg-figSeven-sky\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#6fa3cf\"/><stop offset=\"0.6\" stop-color=\"#b9d6ea\"/><stop offset=\"1\" stop-color=\"#f3e6d2\"/></linearGradient><linearGradient id=\"u4pg-figSeven-snow\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fbfdff\"/><stop offset=\"1\" stop-color=\"#bdd3e6\"/></linearGradient><linearGradient id=\"u4pg-figSeven-hill\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e9f2fa\"/><stop offset=\"1\" stop-color=\"#a9c3db\"/></linearGradient><linearGradient id=\"u4pg-figSeven-fir\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0.3\"><stop offset=\"0\" stop-color=\"#3f8a55\"/><stop offset=\"0.5\" stop-color=\"#22603a\"/><stop offset=\"1\" stop-color=\"#123a24\"/></linearGradient><linearGradient id=\"u4pg-figSeven-bark\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#8a6240\"/><stop offset=\"0.4\" stop-color=\"#6b4526\"/><stop offset=\"1\" stop-color=\"#3a2414\"/></linearGradient><linearGradient id=\"u4pg-figSeven-bear\" x1=\"0\" y1=\"0\" x2=\"0.25\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fffef8\"/><stop offset=\"0.5\" stop-color=\"#f4eedb\"/><stop offset=\"1\" stop-color=\"#bfb79d\"/></linearGradient><radialGradient id=\"u4pg-figSeven-cub\" cx=\"0.35\" cy=\"0.25\" r=\"0.9\"><stop offset=\"0\" stop-color=\"#ffffff\"/><stop offset=\"0.55\" stop-color=\"#f7f2e2\"/><stop offset=\"1\" stop-color=\"#c2baa2\"/></radialGradient><filter id=\"u4pg-figSeven-fur\" x=\"0\" y=\"0\" width=\"1\" height=\"1\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.5 0.9\" numOctaves=\"3\" seed=\"4\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.25  0 0 0 0 0.2  0 0 0 0 0.08  0.9 0 0 0 -0.38\"/><feComposite operator=\"in\" in2=\"SourceGraphic\"/></filter><filter id=\"u4pg-figSeven-grain\" x=\"0\" y=\"0\" width=\"1\" height=\"1\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.03 0.25\" numOctaves=\"2\" seed=\"9\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.35  0 0 0 0 0.5  0 0 0 0 0.7  0.7 0 0 0 -0.25\"/><feComposite operator=\"in\" in2=\"SourceGraphic\"/></filter><filter id=\"u4pg-figSeven-b2\" x=\"-40%\" y=\"-40%\" width=\"180%\" height=\"180%\"><feGaussianBlur stdDeviation=\"2.2\"/></filter><filter id=\"u4pg-figSeven-b5\" x=\"-60%\" y=\"-60%\" width=\"220%\" height=\"220%\"><feGaussianBlur stdDeviation=\"5\"/></filter><clipPath id=\"u4pg-figSeven-clip\"><rect x=\"0\" y=\"0\" width=\"340\" height=\"200\" rx=\"9\"/></clipPath></defs><g clip-path=\"url(#u4pg-figSeven-clip)\"><rect x=\"0\" y=\"0\" width=\"340\" height=\"200\" fill=\"url(#u4pg-figSeven-sky)\"/><ellipse cx=\"250\" cy=\"70\" rx=\"120\" ry=\"16\" fill=\"#ffffff\" opacity=\"0.35\" filter=\"url(#u4pg-figSeven-b5)\"/><path d=\"M0 108 C40 92 80 100 120 104 C160 92 210 88 250 100 C290 90 320 96 340 100 V130 H0 Z\" fill=\"url(#u4pg-figSeven-hill)\"/><path d=\"M0 122 C60 112 120 118 180 116 C240 112 300 118 340 114 V200 H0 Z\" fill=\"url(#u4pg-figSeven-snow)\"/><rect x=\"0\" y=\"114\" width=\"340\" height=\"86\" fill=\"#000\" filter=\"url(#u4pg-figSeven-grain)\" opacity=\"0.5\"/><ellipse cx=\"86\" cy=\"158\" rx=\"52\" ry=\"6\" fill=\"#47688c\" opacity=\"0.5\" filter=\"url(#u4pg-figSeven-b5)\"/><ellipse cx=\"225\" cy=\"160\" rx=\"100\" ry=\"8\" fill=\"#47688c\" opacity=\"0.55\" filter=\"url(#u4pg-figSeven-b5)\"/><rect x=\"42.5\" y=\"120\" width=\"7\" height=\"34\" fill=\"url(#u4pg-figSeven-bark)\"/><ellipse cx=\"46\" cy=\"154\" rx=\"12\" ry=\"3\" fill=\"#fbfdff\"/><path d=\"M46 118 C57.9 132.4 73.2 143.6 80 150 L77.9 147.8 L75.8 152.2 L73.6 147.4 L71.5 150.5 L69.4 146.7 L67.3 151.3 L65.1 147.3 L63 151.8 L60.9 146.7 L58.8 151.3 L56.6 146.8 L54.5 151.5 L52.4 146.6 L50.3 150.6 L48.1 147.2 L46 151.7 L43.9 146.8 L41.8 150.1 L39.6 146.8 L37.5 151.1 L35.4 146.4 L33.3 151.9 L31.1 147.6 L29 151.2 L26.9 146.4 L24.8 151.7 L22.6 146.8 L20.5 151.4 L18.4 146.4 L16.3 152.2 L14.1 147.2 L12 150 C18.8 143.6 34.1 132.4 46 118 Z\" fill=\"url(#u4pg-figSeven-fir)\"/><path d=\"M46 118 C57.9 132.4 73.2 143.6 80 150 L77.9 147.8 L75.8 152.2 L73.6 147.4 L71.5 150.5 L69.4 146.7 L67.3 151.3 L65.1 147.3 L63 151.8 L60.9 146.7 L58.8 151.3 L56.6 146.8 L54.5 151.5 L52.4 146.6 L50.3 150.6 L48.1 147.2 L46 151.7 L43.9 146.8 L41.8 150.1 L39.6 146.8 L37.5 151.1 L35.4 146.4 L33.3 151.9 L31.1 147.6 L29 151.2 L26.9 146.4 L24.8 151.7 L22.6 146.8 L20.5 151.4 L18.4 146.4 L16.3 152.2 L14.1 147.2 L12 150 C18.8 143.6 34.1 132.4 46 118 Z\" fill=\"#000\" filter=\"url(#u4pg-figSeven-fur)\" opacity=\"0.8\"/><path d=\"M46 117.5 C35.8 130.8 20.5 142 13.4 149 C25.6 145.5 35.8 141 41.9 134 C46.7 137.8 56.2 140.4 63 139.1 C56.2 132.4 50.1 126 46 117.5 Z\" fill=\"#f6fbff\" opacity=\"0.92\"/><path d=\"M46 102.7 C56.4 116.3 69.9 126.9 75.8 133 L73.8 130.3 L71.9 135 L69.9 130.3 L67.9 133.4 L65.9 130.4 L63.9 134 L61.9 130.4 L59.9 135.2 L57.9 130 L55.9 134.8 L54 129.5 L52 133.1 L50 130.4 L48 134.3 L46 130 L44 134 L42 130.5 L40 135.2 L38 130.7 L36.1 133.9 L34.1 130.3 L32.1 134.6 L30.1 129.4 L28.1 134.2 L26.1 130.6 L24.1 134 L22.1 130.4 L20.1 133.9 L18.2 130.2 L16.2 133 C22.1 126.9 35.6 116.3 46 102.7 Z\" fill=\"url(#u4pg-figSeven-fir)\"/><path d=\"M46 102.7 C56.4 116.3 69.9 126.9 75.8 133 L73.8 130.3 L71.9 135 L69.9 130.3 L67.9 133.4 L65.9 130.4 L63.9 134 L61.9 130.4 L59.9 135.2 L57.9 130 L55.9 134.8 L54 129.5 L52 133.1 L50 130.4 L48 134.3 L46 130 L44 134 L42 130.5 L40 135.2 L38 130.7 L36.1 133.9 L34.1 130.3 L32.1 134.6 L30.1 129.4 L28.1 134.2 L26.1 130.6 L24.1 134 L22.1 130.4 L20.1 133.9 L18.2 130.2 L16.2 133 C22.1 126.9 35.6 116.3 46 102.7 Z\" fill=\"#000\" filter=\"url(#u4pg-figSeven-fur)\" opacity=\"0.8\"/><path d=\"M19.2 134 Q46 140 72.9 134 L66.9 130 L25.1 130 Z\" fill=\"#0b2416\" opacity=\"0.8\"/><path d=\"M46 102.2 C37.1 114.8 23.6 125.4 17.4 132.1 C28.1 128.8 37.1 124.5 42.4 117.8 C46.6 121.5 55 123.9 60.9 122.7 C55 116.3 49.6 110.3 46 102.2 Z\" fill=\"#f6fbff\" opacity=\"0.92\"/><path d=\"M46 87.3 C55 100.2 66.5 110.3 71.7 116 L69.7 113.3 L67.7 117.3 L65.7 112.9 L63.8 116.6 L61.8 112.4 L59.8 117.1 L57.8 112.5 L55.9 117.5 L53.9 112.8 L51.9 117.2 L49.9 113 L48 117.7 L46 112.4 L44 117 L42.1 112.7 L40.1 116.6 L38.1 112.9 L36.1 116.8 L34.2 113.3 L32.2 116.9 L30.2 112.6 L28.2 118.1 L26.3 113.6 L24.3 118 L22.3 113.7 L20.3 116 C25.5 110.3 37 100.2 46 87.3 Z\" fill=\"url(#u4pg-figSeven-fir)\"/><path d=\"M46 87.3 C55 100.2 66.5 110.3 71.7 116 L69.7 113.3 L67.7 117.3 L65.7 112.9 L63.8 116.6 L61.8 112.4 L59.8 117.1 L57.8 112.5 L55.9 117.5 L53.9 112.8 L51.9 117.2 L49.9 113 L48 117.7 L46 112.4 L44 117 L42.1 112.7 L40.1 116.6 L38.1 112.9 L36.1 116.8 L34.2 113.3 L32.2 116.9 L30.2 112.6 L28.2 118.1 L26.3 113.6 L24.3 118 L22.3 113.7 L20.3 116 C25.5 110.3 37 100.2 46 87.3 Z\" fill=\"#000\" filter=\"url(#u4pg-figSeven-fur)\" opacity=\"0.8\"/><path d=\"M22.9 117 Q46 123 69.1 117 L64 113 L28 113 Z\" fill=\"#0b2416\" opacity=\"0.8\"/><path d=\"M46 86.8 C38.3 98.8 26.8 108.8 21.4 115.1 C30.6 112 38.3 108 42.9 101.7 C46.5 105.1 53.7 107.4 58.8 106.3 C53.7 100.2 49.1 94.5 46 86.8 Z\" fill=\"#f6fbff\" opacity=\"0.92\"/><path d=\"M46 72 C53.5 84.2 63.2 93.6 67.5 99 L65.7 96.2 L63.9 99.4 L62.1 96.7 L60.3 101.4 L58.5 96.5 L56.8 100.5 L55 96.6 L53.2 100.1 L51.4 95.9 L49.6 99.3 L47.8 95.4 L46 101.1 L44.2 95.5 L42.4 101.1 L40.6 95.4 L38.8 100.8 L37 96.4 L35.3 99 L33.5 96.4 L31.7 99.2 L29.9 96.8 L28.1 100.5 L26.3 96.5 L24.5 99 C28.8 93.6 38.5 84.2 46 72 Z\" fill=\"url(#u4pg-figSeven-fir)\"/><path d=\"M46 72 C53.5 84.2 63.2 93.6 67.5 99 L65.7 96.2 L63.9 99.4 L62.1 96.7 L60.3 101.4 L58.5 96.5 L56.8 100.5 L55 96.6 L53.2 100.1 L51.4 95.9 L49.6 99.3 L47.8 95.4 L46 101.1 L44.2 95.5 L42.4 101.1 L40.6 95.4 L38.8 100.8 L37 96.4 L35.3 99 L33.5 96.4 L31.7 99.2 L29.9 96.8 L28.1 100.5 L26.3 96.5 L24.5 99 C28.8 93.6 38.5 84.2 46 72 Z\" fill=\"#000\" filter=\"url(#u4pg-figSeven-fur)\" opacity=\"0.8\"/><path d=\"M26.7 100 Q46 106 65.4 100 L61.1 96 L31 96 Z\" fill=\"#0b2416\" opacity=\"0.8\"/><path d=\"M46 71.5 C39.6 82.8 29.9 92.3 25.4 98.2 C33.1 95.2 39.6 91.4 43.4 85.5 C46.4 88.7 52.5 90.9 56.8 89.8 C52.5 84.2 48.6 78.8 46 71.5 Z\" fill=\"#f6fbff\" opacity=\"0.92\"/><path d=\"M46 56.7 C52.1 68.1 59.9 76.9 63.3 82 L61.8 78.7 L60.2 83.2 L58.6 78.8 L57 82.6 L55.5 78.5 L53.9 82.6 L52.3 79.2 L50.7 84.1 L49.2 79.6 L47.6 83.2 L46 79.8 L44.4 84.2 L42.8 78.8 L41.3 84.2 L39.7 79.8 L38.1 84.2 L36.5 79.5 L35 84.3 L33.4 79 L31.8 83.6 L30.2 79.4 L28.7 82 C32.1 76.9 39.9 68.1 46 56.7 Z\" fill=\"url(#u4pg-figSeven-fir)\"/><path d=\"M46 56.7 C52.1 68.1 59.9 76.9 63.3 82 L61.8 78.7 L60.2 83.2 L58.6 78.8 L57 82.6 L55.5 78.5 L53.9 82.6 L52.3 79.2 L50.7 84.1 L49.2 79.6 L47.6 83.2 L46 79.8 L44.4 84.2 L42.8 78.8 L41.3 84.2 L39.7 79.8 L38.1 84.2 L36.5 79.5 L35 84.3 L33.4 79 L31.8 83.6 L30.2 79.4 L28.7 82 C32.1 76.9 39.9 68.1 46 56.7 Z\" fill=\"#000\" filter=\"url(#u4pg-figSeven-fur)\" opacity=\"0.8\"/><path d=\"M30.4 83 Q46 89 61.6 83 L58.1 79 L33.9 79 Z\" fill=\"#0b2416\" opacity=\"0.8\"/><path d=\"M46 56.2 C40.8 66.8 33 75.7 29.4 81.2 C35.6 78.5 40.8 74.9 43.9 69.3 C46.3 72.4 51.2 74.4 54.7 73.4 C51.2 68.1 48.1 63 46 56.2 Z\" fill=\"#f6fbff\" opacity=\"0.92\"/><path d=\"M46 41.3 C50.6 52 56.5 60.3 59.2 65 L57.7 62.5 L56.2 65.5 L54.8 62 L53.3 65.1 L51.9 61.6 L50.4 66.7 L48.9 61.7 L47.5 66.2 L46 62.8 L44.5 65.3 L43.1 61.4 L41.6 65.3 L40.1 61.8 L38.7 67.1 L37.2 62.7 L35.8 67.1 L34.3 61.5 L32.8 65 C35.5 60.3 41.4 52 46 41.3 Z\" fill=\"url(#u4pg-figSeven-fir)\"/><path d=\"M46 41.3 C50.6 52 56.5 60.3 59.2 65 L57.7 62.5 L56.2 65.5 L54.8 62 L53.3 65.1 L51.9 61.6 L50.4 66.7 L48.9 61.7 L47.5 66.2 L46 62.8 L44.5 65.3 L43.1 61.4 L41.6 65.3 L40.1 61.8 L38.7 67.1 L37.2 62.7 L35.8 67.1 L34.3 61.5 L32.8 65 C35.5 60.3 41.4 52 46 41.3 Z\" fill=\"#000\" filter=\"url(#u4pg-figSeven-fur)\" opacity=\"0.8\"/><path d=\"M34.2 66 Q46 72 57.9 66 L55.2 62 L36.8 62 Z\" fill=\"#0b2416\" opacity=\"0.8\"/><path d=\"M46 40.8 C42.1 50.8 36.1 59.1 33.4 64.3 C38.1 61.7 42.1 58.4 44.4 53.2 C46.3 56 50 57.9 52.6 57 C50 52 47.6 47.2 46 40.8 Z\" fill=\"#f6fbff\" opacity=\"0.92\"/><path d=\"M46 26 C49.2 35.9 53.2 43.6 55 48 L53.9 44.3 L52.8 50.3 L51.6 44.7 L50.5 49 L49.4 45.4 L48.3 49.7 L47.1 44.5 L46 49 L44.9 45.4 L43.8 49 L42.6 44.5 L41.5 49.3 L40.4 45.3 L39.3 49.5 L38.1 44.7 L37 48 C38.8 43.6 42.9 35.9 46 26 Z\" fill=\"url(#u4pg-figSeven-fir)\"/><path d=\"M46 26 C49.2 35.9 53.2 43.6 55 48 L53.9 44.3 L52.8 50.3 L51.6 44.7 L50.5 49 L49.4 45.4 L48.3 49.7 L47.1 44.5 L46 49 L44.9 45.4 L43.8 49 L42.6 44.5 L41.5 49.3 L40.4 45.3 L39.3 49.5 L38.1 44.7 L37 48 C38.8 43.6 42.9 35.9 46 26 Z\" fill=\"#000\" filter=\"url(#u4pg-figSeven-fur)\" opacity=\"0.8\"/><path d=\"M37.9 49 Q46 55 54.1 49 L52.3 45 L39.7 45 Z\" fill=\"#0b2416\" opacity=\"0.8\"/><path d=\"M46 25.5 C43.3 34.8 39.3 42.5 37.4 47.3 C40.6 44.9 43.3 41.8 44.9 37 C46.2 39.6 48.7 41.4 50.5 40.5 C48.7 35.9 47.1 31.5 46 25.5 Z\" fill=\"#f6fbff\" opacity=\"0.92\"/><g><path d=\"M132 150 C122 132 130 111 158 104 C186 96 220 96 244 102 C258 105 268 110 274 116 C282 128 284 144 280 154 C240 160 170 160 132 150 Z\" fill=\"url(#u4pg-figSeven-bear)\"/><path d=\"M132 150 C122 132 130 111 158 104 C186 96 220 96 244 102 C258 105 268 110 274 116 C282 128 284 144 280 154 C240 160 170 160 132 150 Z\" fill=\"#000\" filter=\"url(#u4pg-figSeven-fur)\" opacity=\"0.5\"/><path d=\"M126 148 C124 140 134 134 146 138 C156 142 160 150 154 156 C146 160 130 158 126 148 Z\" fill=\"url(#u4pg-figSeven-bear)\" stroke=\"#a69f88\" stroke-width=\"0.4\"/><path d=\"M226 150 C250 138 296 140 316 147 C324 150 323 157 315 158 C290 160 250 160 226 158 Z\" fill=\"url(#u4pg-figSeven-bear)\"/><path d=\"M246 143 C270 139 298 141 316 147 C324 150 323 157 315 158\" fill=\"none\" stroke=\"#a69f88\" stroke-width=\"0.5\"/><path d=\"M308 150 v6 M313 150.5 v5.5 M318 152 v4\" stroke=\"#8d8672\" stroke-width=\"0.5\"/><path d=\"M250 112 C258 101 274 100 284 106 C296 111 306 119 311 126 C314 131 311 137 304 139 C290 143 270 142 258 138 C250 132 247 120 250 112 Z\" fill=\"url(#u4pg-figSeven-bear)\" stroke=\"#a69f88\" stroke-width=\"0.4\"/><path d=\"M258 138 C270 142 290 143 304 139 C296 146 270 148 256 143 Z\" fill=\"#8d8672\" opacity=\"0.45\" filter=\"url(#u4pg-figSeven-b2)\"/><path d=\"M262 104 C261 98 268 96 271 101 C272 104 270 107 266 107 Z\" fill=\"#f1ead6\" stroke=\"#a69f88\" stroke-width=\"0.4\"/><path d=\"M265 103 C265 100 268 100 269 103\" fill=\"none\" stroke=\"#7b7462\" stroke-width=\"0.7\"/><ellipse cx=\"287\" cy=\"117.500\" rx=\"1.7\" ry=\"1.4\" fill=\"#17140f\"/><circle cx=\"286.500\" cy=\"117\" r=\"0.45\" fill=\"#fff\"/><path d=\"M305 124 C309 123 313 126 312 130 C310 133 305 132 303 129 Z\" fill=\"#17140f\"/><path d=\"M292 136.500 C298 137.500 304 136.500 308 134\" fill=\"none\" stroke=\"#6d6655\" stroke-width=\"0.5\"/><path d=\"M150 140 C180 150 230 150 262 140\" fill=\"none\" stroke=\"#8d8672\" stroke-width=\"5\" opacity=\"0.28\" filter=\"url(#u4pg-figSeven-b2)\"/></g><ellipse cx=\"158\" cy=\"150\" rx=\"26\" ry=\"5\" fill=\"#5a5340\" opacity=\"0.4\" filter=\"url(#u4pg-figSeven-b2)\"/><g><path d=\"M136 146 C130 130 138 116 152 112 C166 110 176 120 176 134 C176 146 168 152 154 152 C146 152 139 150 136 146 Z\" fill=\"url(#u4pg-figSeven-cub)\" stroke=\"#b0a890\" stroke-width=\"0.4\"/><path d=\"M150 146 C146 152 154 156 162 154 C168 152 168 146 162 144 Z\" fill=\"url(#u4pg-figSeven-cub)\" stroke=\"#b0a890\" stroke-width=\"0.4\"/><path d=\"M161 106 C160 98 168 92 176 94 C184 95 189 101 190 106 C191 111 188 115 182 116 C174 118 164 115 161 106 Z\" fill=\"url(#u4pg-figSeven-cub)\" stroke=\"#b0a890\" stroke-width=\"0.4\"/><path d=\"M136 146 C130 130 138 116 152 112 C166 110 176 120 176 134 C176 146 168 152 154 152 C146 152 139 150 136 146 Z\" fill=\"#000\" filter=\"url(#u4pg-figSeven-fur)\" opacity=\"0.35\"/><circle cx=\"165\" cy=\"95.500\" r=\"3.200\" fill=\"#f4eedb\" stroke=\"#b0a890\" stroke-width=\"0.4\"/><circle cx=\"165.300\" cy=\"96\" r=\"1.3\" fill=\"#d6cdb4\"/><circle cx=\"176.500\" cy=\"93.800\" r=\"2.800\" fill=\"#f4eedb\" stroke=\"#b0a890\" stroke-width=\"0.4\"/><circle cx=\"179\" cy=\"103\" r=\"1.3\" fill=\"#17140f\"/><circle cx=\"178.600\" cy=\"102.600\" r=\"0.4\" fill=\"#fff\"/><path d=\"M186 106 C189 105 191 107 190 110 C188 112 185 110 185 108 Z\" fill=\"#17140f\"/></g><g fill=\"#ffffff\" opacity=\"0.6\" filter=\"url(#u4pg-figSeven-b2)\"><ellipse cx=\"319\" cy=\"126\" rx=\"5\" ry=\"3.200\"/><ellipse cx=\"327\" cy=\"122\" rx=\"4\" ry=\"2.600\"/></g><line x1=\"40\" y1=\"62\" x2=\"30\" y2=\"24\" stroke=\"#ffffff\" stroke-width=\"2.2\" stroke-linecap=\"round\" opacity=\"0.85\"/><line x1=\"40\" y1=\"62\" x2=\"30\" y2=\"24\" stroke=\"#16222e\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><circle cx=\"40\" cy=\"62\" r=\"1.6\" fill=\"#16222e\" stroke=\"#fff\" stroke-width=\"0.6\"/><line x1=\"60\" y1=\"96\" x2=\"104\" y2=\"24\" stroke=\"#ffffff\" stroke-width=\"2.2\" stroke-linecap=\"round\" opacity=\"0.85\"/><line x1=\"60\" y1=\"96\" x2=\"104\" y2=\"24\" stroke=\"#16222e\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><circle cx=\"60\" cy=\"96\" r=\"1.6\" fill=\"#16222e\" stroke=\"#fff\" stroke-width=\"0.6\"/><line x1=\"222\" y1=\"104\" x2=\"230\" y2=\"24\" stroke=\"#ffffff\" stroke-width=\"2.2\" stroke-linecap=\"round\" opacity=\"0.85\"/><line x1=\"222\" y1=\"104\" x2=\"230\" y2=\"24\" stroke=\"#16222e\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><circle cx=\"222\" cy=\"104\" r=\"1.6\" fill=\"#16222e\" stroke=\"#fff\" stroke-width=\"0.6\"/><line x1=\"146\" y1=\"132\" x2=\"66\" y2=\"180\" stroke=\"#ffffff\" stroke-width=\"2.2\" stroke-linecap=\"round\" opacity=\"0.85\"/><line x1=\"146\" y1=\"132\" x2=\"66\" y2=\"180\" stroke=\"#16222e\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><circle cx=\"146\" cy=\"132\" r=\"1.6\" fill=\"#16222e\" stroke=\"#fff\" stroke-width=\"0.6\"/><line x1=\"180\" y1=\"104\" x2=\"140\" y2=\"180\" stroke=\"#ffffff\" stroke-width=\"2.2\" stroke-linecap=\"round\" opacity=\"0.85\"/><line x1=\"180\" y1=\"104\" x2=\"140\" y2=\"180\" stroke=\"#16222e\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><circle cx=\"180\" cy=\"104\" r=\"1.6\" fill=\"#16222e\" stroke=\"#fff\" stroke-width=\"0.6\"/><line x1=\"215\" y1=\"150\" x2=\"220\" y2=\"180\" stroke=\"#ffffff\" stroke-width=\"2.2\" stroke-linecap=\"round\" opacity=\"0.85\"/><line x1=\"215\" y1=\"150\" x2=\"220\" y2=\"180\" stroke=\"#16222e\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><circle cx=\"215\" cy=\"150\" r=\"1.6\" fill=\"#16222e\" stroke=\"#fff\" stroke-width=\"0.6\"/><line x1=\"313\" y1=\"131\" x2=\"300\" y2=\"180\" stroke=\"#ffffff\" stroke-width=\"2.2\" stroke-linecap=\"round\" opacity=\"0.85\"/><line x1=\"313\" y1=\"131\" x2=\"300\" y2=\"180\" stroke=\"#16222e\" stroke-width=\"0.8\" stroke-linecap=\"round\"/><circle cx=\"313\" cy=\"131\" r=\"1.6\" fill=\"#16222e\" stroke=\"#fff\" stroke-width=\"0.6\"/><text x=\"30\" y=\"19\" text-anchor=\"middle\" fill=\"#101820\" stroke=\"#ffffff\" stroke-width=\"2.8\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"dinh dưỡng\">nutrition</text><text x=\"110\" y=\"19\" text-anchor=\"middle\" fill=\"#101820\" stroke=\"#ffffff\" stroke-width=\"2.8\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"sinh trưởng\">growth</text><text x=\"230\" y=\"19\" text-anchor=\"middle\" fill=\"#101820\" stroke=\"#ffffff\" stroke-width=\"2.8\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"vận động\">movement</text><text x=\"60\" y=\"191\" text-anchor=\"middle\" fill=\"#101820\" stroke=\"#ffffff\" stroke-width=\"2.8\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"sinh sản\">reproduction</text><text x=\"140\" y=\"191\" text-anchor=\"middle\" fill=\"#101820\" stroke=\"#ffffff\" stroke-width=\"2.8\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"cảm ứng\">sensitivity</text><text x=\"220\" y=\"191\" text-anchor=\"middle\" fill=\"#101820\" stroke=\"#ffffff\" stroke-width=\"2.8\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"hô hấp\">respiration</text><text x=\"300\" y=\"191\" text-anchor=\"middle\" fill=\"#101820\" stroke=\"#ffffff\" stroke-width=\"2.8\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"bài tiết\">excretion</text></g></svg>";

  // ---------- 4.2 ----------
  var figSize = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 120\" font-family=\"sans-serif\" font-size=\"10\"><defs><radialGradient id=\"u4pg-figSize-bg\" gradientUnits=\"userSpaceOnUse\" cx=\"128\" cy=\"48\" r=\"240\"><stop offset=\"0\" stop-color=\"#27506e\"/><stop offset=\"0.6\" stop-color=\"#14304a\"/><stop offset=\"1\" stop-color=\"#0a1a2c\"/></radialGradient><radialGradient id=\"u4pg-figSize-coat\" cx=\"0.32\" cy=\"0.3\" r=\"0.8\"><stop offset=\"0\" stop-color=\"#d6fff3\"/><stop offset=\"0.45\" stop-color=\"#63cdb6\"/><stop offset=\"1\" stop-color=\"#1d6f66\"/></radialGradient><radialGradient id=\"u4pg-figSize-core\" cx=\"0.62\" cy=\"0.66\" r=\"0.75\"><stop offset=\"0\" stop-color=\"#ffd59a\"/><stop offset=\"0.6\" stop-color=\"#f2a55a\"/><stop offset=\"1\" stop-color=\"#9c5220\"/></radialGradient><radialGradient id=\"u4pg-figSize-knob\" cx=\"0.32\" cy=\"0.3\" r=\"0.8\"><stop offset=\"0\" stop-color=\"#eafff9\"/><stop offset=\"0.5\" stop-color=\"#7fd9c4\"/><stop offset=\"1\" stop-color=\"#24766c\"/></radialGradient><radialGradient id=\"u4pg-figSize-cell\" cx=\"0.36\" cy=\"0.3\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#e9f6ff\"/><stop offset=\"0.55\" stop-color=\"#a9cfee\"/><stop offset=\"1\" stop-color=\"#4f86b8\"/></radialGradient><radialGradient id=\"u4pg-figSize-nuc\" cx=\"0.32\" cy=\"0.3\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#c9a6f0\"/><stop offset=\"0.5\" stop-color=\"#7d4fb8\"/><stop offset=\"1\" stop-color=\"#3b1f66\"/></radialGradient><filter id=\"u4pg-figSize-gran\" x=\"0\" y=\"0\" width=\"1\" height=\"1\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.35\" numOctaves=\"3\" seed=\"5\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.1 0 0 0 0 0.25 0 0 0 0 0.45 1.1 0 0 0 -0.5\"/><feComposite operator=\"in\" in2=\"SourceGraphic\"/></filter><filter id=\"u4pg-figSize-b1\" x=\"-40%\" y=\"-40%\" width=\"180%\" height=\"180%\"><feGaussianBlur stdDeviation=\"1\"/></filter><filter id=\"u4pg-figSize-b4\" x=\"-70%\" y=\"-70%\" width=\"240%\" height=\"240%\"><feGaussianBlur stdDeviation=\"4\"/></filter><clipPath id=\"u4pg-figSize-clip\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"120\" rx=\"9\"/></clipPath></defs><g clip-path=\"url(#u4pg-figSize-clip)\"><rect x=\"0\" y=\"0\" width=\"320\" height=\"120\" fill=\"url(#u4pg-figSize-bg)\"/><circle cx=\"0\" cy=\"47.4\" r=\"7.2\" fill=\"#9fd0f0\" opacity=\"0\"/><circle cx=\"191.5\" cy=\"78.8\" r=\"5.7\" fill=\"#9fd0f0\" opacity=\"0\"/><circle cx=\"12.1\" cy=\"96.5\" r=\"5.8\" fill=\"#9fd0f0\" opacity=\"0.1\"/><circle cx=\"157.7\" cy=\"12.4\" r=\"5.9\" fill=\"#9fd0f0\" opacity=\"0.1\"/><circle cx=\"4.3\" cy=\"2.8\" r=\"5.8\" fill=\"#9fd0f0\" opacity=\"0\"/><circle cx=\"80.8\" cy=\"7.2\" r=\"13.2\" fill=\"#9fd0f0\" opacity=\"0.1\"/><circle cx=\"172.3\" cy=\"69.7\" r=\"7.3\" fill=\"#9fd0f0\" opacity=\"0.1\"/><circle cx=\"79.4\" cy=\"12.4\" r=\"12.8\" fill=\"#9fd0f0\" opacity=\"0\"/><circle cx=\"252\" cy=\"17.1\" r=\"6.5\" fill=\"#9fd0f0\" opacity=\"0.1\"/><path d=\"M163.8 60 C164 69.3 165.5 80.5 157.8 88.2 C150 95.9 132.6 103.6 117.5 106.3 C102.5 109.1 81.6 108.1 67.4 104.7 C53.1 101.2 41.1 93.1 32 85.7 C22.9 78.2 14.1 69.1 12.8 60 C11.4 50.9 14.6 37.9 24 30.9 C33.3 23.8 53.6 20.1 68.8 18 C84 15.8 100.6 15.5 115.2 17.9 C129.8 20.3 148.3 25.4 156.4 32.4 C164.5 39.4 163.5 50.7 163.8 60 Z\" fill=\"#06101c\" opacity=\"0.5\" filter=\"url(#u4pg-figSize-b4)\" transform=\"translate(3 4)\"/><path d=\"M163.8 60 C164 69.3 165.5 80.5 157.8 88.2 C150 95.9 132.6 103.6 117.5 106.3 C102.5 109.1 81.6 108.1 67.4 104.7 C53.1 101.2 41.1 93.1 32 85.7 C22.9 78.2 14.1 69.1 12.8 60 C11.4 50.9 14.6 37.9 24 30.9 C33.3 23.8 53.6 20.1 68.8 18 C84 15.8 100.6 15.5 115.2 17.9 C129.8 20.3 148.3 25.4 156.4 32.4 C164.5 39.4 163.5 50.7 163.8 60 Z\" fill=\"url(#u4pg-figSize-cell)\" opacity=\"0.95\"/><path d=\"M163.8 60 C164 69.3 165.5 80.5 157.8 88.2 C150 95.9 132.6 103.6 117.5 106.3 C102.5 109.1 81.6 108.1 67.4 104.7 C53.1 101.2 41.1 93.1 32 85.7 C22.9 78.2 14.1 69.1 12.8 60 C11.4 50.9 14.6 37.9 24 30.9 C33.3 23.8 53.6 20.1 68.8 18 C84 15.8 100.6 15.5 115.2 17.9 C129.8 20.3 148.3 25.4 156.4 32.4 C164.5 39.4 163.5 50.7 163.8 60 Z\" fill=\"#000\" filter=\"url(#u4pg-figSize-gran)\" opacity=\"0.7\"/><path d=\"M163.8 60 C164 69.3 165.5 80.5 157.8 88.2 C150 95.9 132.6 103.6 117.5 106.3 C102.5 109.1 81.6 108.1 67.4 104.7 C53.1 101.2 41.1 93.1 32 85.7 C22.9 78.2 14.1 69.1 12.8 60 C11.4 50.9 14.6 37.9 24 30.9 C33.3 23.8 53.6 20.1 68.8 18 C84 15.8 100.6 15.5 115.2 17.9 C129.8 20.3 148.3 25.4 156.4 32.4 C164.5 39.4 163.5 50.7 163.8 60 Z\" fill=\"none\" stroke=\"#e4f3ff\" stroke-width=\"1.6\" opacity=\"0.9\"/><path d=\"M163.8 60 C164 69.3 165.5 80.5 157.8 88.2 C150 95.9 132.6 103.6 117.5 106.3 C102.5 109.1 81.6 108.1 67.4 104.7 C53.1 101.2 41.1 93.1 32 85.7 C22.9 78.2 14.1 69.1 12.8 60 C11.4 50.9 14.6 37.9 24 30.9 C33.3 23.8 53.6 20.1 68.8 18 C84 15.8 100.6 15.5 115.2 17.9 C129.8 20.3 148.3 25.4 156.4 32.4 C164.5 39.4 163.5 50.7 163.8 60 Z\" fill=\"none\" stroke=\"#2c5f8f\" stroke-width=\"0.5\"/><ellipse cx=\"60\" cy=\"38\" rx=\"26\" ry=\"9\" fill=\"#ffffff\" opacity=\"0.35\" filter=\"url(#u4pg-figSize-b4)\"/><ellipse cx=\"100\" cy=\"68\" rx=\"17\" ry=\"13\" fill=\"#0b2038\" opacity=\"0.45\" filter=\"url(#u4pg-figSize-b1)\" transform=\"translate(1.5 2)\"/><ellipse cx=\"100\" cy=\"66\" rx=\"17\" ry=\"13\" fill=\"url(#u4pg-figSize-nuc)\"/><ellipse cx=\"100\" cy=\"66\" rx=\"17\" ry=\"13\" fill=\"#000\" filter=\"url(#u4pg-figSize-gran)\" opacity=\"0.5\"/><ellipse cx=\"105\" cy=\"69\" rx=\"4.5\" ry=\"3.5\" fill=\"#2a1250\" opacity=\"0.7\"/><ellipse cx=\"93\" cy=\"60\" rx=\"5\" ry=\"2.5\" fill=\"#fff\" opacity=\"0.35\" filter=\"url(#u4pg-figSize-b1)\"/><circle cx=\"232\" cy=\"46\" r=\"5\" fill=\"#8ff0dc\" opacity=\"0.35\" filter=\"url(#u4pg-figSize-b1)\"/><circle cx=\"232\" cy=\"46\" r=\"1.5\" fill=\"#b9fff0\" stroke=\"#2f8f82\" stroke-width=\"0.4\"/><line x1=\"150\" y1=\"34\" x2=\"188\" y2=\"20\" stroke=\"#0b1524\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\"0.7\"/><line x1=\"150\" y1=\"34\" x2=\"188\" y2=\"20\" stroke=\"#ffffff\" stroke-width=\"0.7\" stroke-linecap=\"round\"/><circle cx=\"150\" cy=\"34\" r=\"1.4\" fill=\"#ffffff\"/><line x1=\"112\" y1=\"72\" x2=\"188\" y2=\"100\" stroke=\"#0b1524\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\"0.7\"/><line x1=\"112\" y1=\"72\" x2=\"188\" y2=\"100\" stroke=\"#ffffff\" stroke-width=\"0.7\" stroke-linecap=\"round\"/><circle cx=\"112\" cy=\"72\" r=\"1.4\" fill=\"#ffffff\"/><line x1=\"231\" y1=\"48.5\" x2=\"224\" y2=\"66\" stroke=\"#0b1524\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\"0.7\"/><line x1=\"231\" y1=\"48.5\" x2=\"224\" y2=\"66\" stroke=\"#ffffff\" stroke-width=\"0.7\" stroke-linecap=\"round\"/><circle cx=\"231\" cy=\"48.5\" r=\"1.4\" fill=\"#ffffff\"/><text x=\"193\" y=\"21.5\" text-anchor=\"start\" fill=\"#ffffff\" stroke=\"#0b1524\" stroke-width=\"2.6\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"một tế bào của em\">one of your cells</text><text x=\"193\" y=\"103.5\" text-anchor=\"start\" fill=\"#ffffff\" stroke=\"#0b1524\" stroke-width=\"2.6\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"nhân\">nucleus</text><text x=\"228\" y=\"76\" text-anchor=\"start\" fill=\"#ffffff\" stroke=\"#0b1524\" stroke-width=\"2.6\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"một virus\">a virus</text><text x=\"228\" y=\"87\" text-anchor=\"start\" fill=\"#ffffff\" stroke=\"#0b1524\" stroke-width=\"2.2\" stroke-linejoin=\"round\" paint-order=\"stroke\" font-size=\"8\" data-vi=\"(thật ra còn nhỏ hơn nhiều)\">(really far smaller still)</text></g></svg>";

  var figVirus = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 370 170\" font-family=\"sans-serif\" font-size=\"10\"><defs><radialGradient id=\"u4pg-figVirus-bg\" gradientUnits=\"userSpaceOnUse\" cx=\"148\" cy=\"68\" r=\"277.5\"><stop offset=\"0\" stop-color=\"#27506e\"/><stop offset=\"0.6\" stop-color=\"#14304a\"/><stop offset=\"1\" stop-color=\"#0a1a2c\"/></radialGradient><radialGradient id=\"u4pg-figVirus-coat\" cx=\"0.32\" cy=\"0.3\" r=\"0.8\"><stop offset=\"0\" stop-color=\"#d6fff3\"/><stop offset=\"0.45\" stop-color=\"#63cdb6\"/><stop offset=\"1\" stop-color=\"#1d6f66\"/></radialGradient><radialGradient id=\"u4pg-figVirus-core\" cx=\"0.62\" cy=\"0.66\" r=\"0.75\"><stop offset=\"0\" stop-color=\"#ffd59a\"/><stop offset=\"0.6\" stop-color=\"#f2a55a\"/><stop offset=\"1\" stop-color=\"#9c5220\"/></radialGradient><radialGradient id=\"u4pg-figVirus-knob\" cx=\"0.32\" cy=\"0.3\" r=\"0.8\"><stop offset=\"0\" stop-color=\"#eafff9\"/><stop offset=\"0.5\" stop-color=\"#7fd9c4\"/><stop offset=\"1\" stop-color=\"#24766c\"/></radialGradient><radialGradient id=\"u4pg-figVirus-cell\" cx=\"0.36\" cy=\"0.3\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#e9f6ff\"/><stop offset=\"0.55\" stop-color=\"#a9cfee\"/><stop offset=\"1\" stop-color=\"#4f86b8\"/></radialGradient><radialGradient id=\"u4pg-figVirus-nuc\" cx=\"0.32\" cy=\"0.3\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#c9a6f0\"/><stop offset=\"0.5\" stop-color=\"#7d4fb8\"/><stop offset=\"1\" stop-color=\"#3b1f66\"/></radialGradient><filter id=\"u4pg-figVirus-gran\" x=\"0\" y=\"0\" width=\"1\" height=\"1\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.35\" numOctaves=\"3\" seed=\"5\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.1 0 0 0 0 0.25 0 0 0 0 0.45 1.1 0 0 0 -0.5\"/><feComposite operator=\"in\" in2=\"SourceGraphic\"/></filter><filter id=\"u4pg-figVirus-b1\" x=\"-40%\" y=\"-40%\" width=\"180%\" height=\"180%\"><feGaussianBlur stdDeviation=\"1\"/></filter><filter id=\"u4pg-figVirus-b4\" x=\"-70%\" y=\"-70%\" width=\"240%\" height=\"240%\"><feGaussianBlur stdDeviation=\"4\"/></filter><clipPath id=\"u4pg-figVirus-clip\"><rect x=\"0\" y=\"0\" width=\"370\" height=\"170\" rx=\"9\"/></clipPath></defs><g clip-path=\"url(#u4pg-figVirus-clip)\"><rect x=\"0\" y=\"0\" width=\"370\" height=\"170\" fill=\"url(#u4pg-figVirus-bg)\"/><circle cx=\"0\" cy=\"111.8\" r=\"13.3\" fill=\"#9fd0f0\" opacity=\"0\"/><circle cx=\"245.6\" cy=\"16.1\" r=\"6.8\" fill=\"#9fd0f0\" opacity=\"0\"/><circle cx=\"146.7\" cy=\"114.5\" r=\"15\" fill=\"#9fd0f0\" opacity=\"0.1\"/><circle cx=\"57.3\" cy=\"29.4\" r=\"7.2\" fill=\"#9fd0f0\" opacity=\"0.1\"/><circle cx=\"131.6\" cy=\"6.5\" r=\"15\" fill=\"#9fd0f0\" opacity=\"0\"/><circle cx=\"32.3\" cy=\"73.8\" r=\"15.3\" fill=\"#9fd0f0\" opacity=\"0.1\"/><circle cx=\"85.4\" cy=\"107.9\" r=\"9.5\" fill=\"#9fd0f0\" opacity=\"0\"/><circle cx=\"29.6\" cy=\"86\" r=\"10.6\" fill=\"#9fd0f0\" opacity=\"0.1\"/><circle cx=\"115.5\" cy=\"40.3\" r=\"12.2\" fill=\"#9fd0f0\" opacity=\"0.1\"/><ellipse cx=\"100\" cy=\"96\" rx=\"62\" ry=\"58\" fill=\"#040a14\" opacity=\"0.5\" filter=\"url(#u4pg-figVirus-b4)\"/><circle cx=\"92\" cy=\"86\" r=\"65\" fill=\"#8ff0dc\" opacity=\"0.22\" filter=\"url(#u4pg-figVirus-b4)\"/><line x1=\"144.7\" y1=\"91.8\" x2=\"156.6\" y2=\"93.1\" stroke=\"#2f8f82\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"156.6\" cy=\"93.1\" r=\"4.2\" fill=\"url(#u4pg-figVirus-knob)\"/><line x1=\"136.9\" y1=\"114.1\" x2=\"147.1\" y2=\"120.5\" stroke=\"#2f8f82\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"147.1\" cy=\"120.5\" r=\"4.2\" fill=\"url(#u4pg-figVirus-knob)\"/><line x1=\"120.3\" y1=\"130.8\" x2=\"126.7\" y2=\"141\" stroke=\"#2f8f82\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"126.7\" cy=\"141\" r=\"4.2\" fill=\"url(#u4pg-figVirus-knob)\"/><line x1=\"98\" y1=\"138.7\" x2=\"99.4\" y2=\"150.6\" stroke=\"#2f8f82\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"99.4\" cy=\"150.6\" r=\"4.2\" fill=\"url(#u4pg-figVirus-knob)\"/><line x1=\"74.6\" y1=\"136.1\" x2=\"70.7\" y2=\"147.4\" stroke=\"#2f8f82\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"70.7\" cy=\"147.4\" r=\"4.2\" fill=\"url(#u4pg-figVirus-knob)\"/><line x1=\"54.6\" y1=\"123.6\" x2=\"46.1\" y2=\"132.1\" stroke=\"#2f8f82\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"46.1\" cy=\"132.1\" r=\"4.2\" fill=\"url(#u4pg-figVirus-knob)\"/><line x1=\"42\" y1=\"103.6\" x2=\"30.7\" y2=\"107.6\" stroke=\"#2f8f82\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"30.7\" cy=\"107.6\" r=\"4.2\" fill=\"url(#u4pg-figVirus-knob)\"/><line x1=\"39.3\" y1=\"80.2\" x2=\"27.4\" y2=\"78.9\" stroke=\"#2f8f82\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"27.4\" cy=\"78.9\" r=\"4.2\" fill=\"url(#u4pg-figVirus-knob)\"/><line x1=\"47.1\" y1=\"57.9\" x2=\"36.9\" y2=\"51.5\" stroke=\"#2f8f82\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"36.9\" cy=\"51.5\" r=\"4.2\" fill=\"url(#u4pg-figVirus-knob)\"/><line x1=\"63.7\" y1=\"41.2\" x2=\"57.3\" y2=\"31\" stroke=\"#2f8f82\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"57.3\" cy=\"31\" r=\"4.2\" fill=\"url(#u4pg-figVirus-knob)\"/><line x1=\"86\" y1=\"33.3\" x2=\"84.6\" y2=\"21.4\" stroke=\"#2f8f82\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"84.6\" cy=\"21.4\" r=\"4.2\" fill=\"url(#u4pg-figVirus-knob)\"/><line x1=\"109.4\" y1=\"35.9\" x2=\"113.3\" y2=\"24.6\" stroke=\"#2f8f82\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"113.3\" cy=\"24.6\" r=\"4.2\" fill=\"url(#u4pg-figVirus-knob)\"/><line x1=\"129.4\" y1=\"48.4\" x2=\"137.9\" y2=\"39.9\" stroke=\"#2f8f82\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"137.9\" cy=\"39.9\" r=\"4.2\" fill=\"url(#u4pg-figVirus-knob)\"/><line x1=\"142\" y1=\"68.4\" x2=\"153.3\" y2=\"64.4\" stroke=\"#2f8f82\" stroke-width=\"3.8\" stroke-linecap=\"round\"/><circle cx=\"153.3\" cy=\"64.4\" r=\"4.2\" fill=\"url(#u4pg-figVirus-knob)\"/><circle cx=\"92\" cy=\"86\" r=\"54\" fill=\"url(#u4pg-figVirus-coat)\"/><circle cx=\"92\" cy=\"86\" r=\"44\" fill=\"url(#u4pg-figVirus-core)\"/><circle cx=\"92\" cy=\"86\" r=\"42.5\" fill=\"none\" stroke=\"#5a2c10\" stroke-width=\"3\" opacity=\"0.4\" filter=\"url(#u4pg-figVirus-b1)\"/><circle cx=\"92\" cy=\"86\" r=\"49\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"0.6\" opacity=\"0.35\"/><circle cx=\"92\" cy=\"86\" r=\"54\" fill=\"none\" stroke=\"#0f4a44\" stroke-width=\"0.6\"/><g transform=\"translate(66 66) rotate(8)\"><path d=\"M0 0 q1.6 -4 3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0\" fill=\"none\" stroke=\"#7a2410\" stroke-width=\"2.8\" stroke-linecap=\"round\" opacity=\"0.55\"/><path d=\"M0 0 q1.6 -4 3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0\" fill=\"none\" stroke=\"#d9512c\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><path d=\"M0 0 q1.6 -4 3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0\" fill=\"none\" stroke=\"#ffb08a\" stroke-width=\"0.5\" stroke-linecap=\"round\" transform=\"translate(0 -0.5)\"/></g><g transform=\"translate(98 58) rotate(-12)\"><path d=\"M0 0 q1.5 -4 3 0 t3 0 t3 0 t3 0 t3 0 t3 0 t3 0 t3 0\" fill=\"none\" stroke=\"#7a2410\" stroke-width=\"2.8\" stroke-linecap=\"round\" opacity=\"0.55\"/><path d=\"M0 0 q1.5 -4 3 0 t3 0 t3 0 t3 0 t3 0 t3 0 t3 0 t3 0\" fill=\"none\" stroke=\"#d9512c\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><path d=\"M0 0 q1.5 -4 3 0 t3 0 t3 0 t3 0 t3 0 t3 0 t3 0 t3 0\" fill=\"none\" stroke=\"#ffb08a\" stroke-width=\"0.5\" stroke-linecap=\"round\" transform=\"translate(0 -0.5)\"/></g><g transform=\"translate(70 84) rotate(14)\"><path d=\"M0 0 q1.9 -4.5 3.8 0 t3.8 0 t3.8 0 t3.8 0 t3.8 0 t3.8 0 t3.8 0 t3.8 0\" fill=\"none\" stroke=\"#7a2410\" stroke-width=\"2.8\" stroke-linecap=\"round\" opacity=\"0.55\"/><path d=\"M0 0 q1.9 -4.5 3.8 0 t3.8 0 t3.8 0 t3.8 0 t3.8 0 t3.8 0 t3.8 0 t3.8 0\" fill=\"none\" stroke=\"#d9512c\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><path d=\"M0 0 q1.9 -4.5 3.8 0 t3.8 0 t3.8 0 t3.8 0 t3.8 0 t3.8 0 t3.8 0 t3.8 0\" fill=\"none\" stroke=\"#ffb08a\" stroke-width=\"0.5\" stroke-linecap=\"round\" transform=\"translate(0 -0.5)\"/></g><g transform=\"translate(104 82) rotate(20)\"><path d=\"M0 0 q1.5 -4 3 0 t3 0 t3 0 t3 0 t3 0 t3 0 t3 0 t3 0\" fill=\"none\" stroke=\"#7a2410\" stroke-width=\"2.8\" stroke-linecap=\"round\" opacity=\"0.55\"/><path d=\"M0 0 q1.5 -4 3 0 t3 0 t3 0 t3 0 t3 0 t3 0 t3 0 t3 0\" fill=\"none\" stroke=\"#d9512c\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><path d=\"M0 0 q1.5 -4 3 0 t3 0 t3 0 t3 0 t3 0 t3 0 t3 0 t3 0\" fill=\"none\" stroke=\"#ffb08a\" stroke-width=\"0.5\" stroke-linecap=\"round\" transform=\"translate(0 -0.5)\"/></g><g transform=\"translate(64 104) rotate(-6)\"><path d=\"M0 0 q1.6 -4 3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0\" fill=\"none\" stroke=\"#7a2410\" stroke-width=\"2.8\" stroke-linecap=\"round\" opacity=\"0.55\"/><path d=\"M0 0 q1.6 -4 3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0\" fill=\"none\" stroke=\"#d9512c\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><path d=\"M0 0 q1.6 -4 3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0\" fill=\"none\" stroke=\"#ffb08a\" stroke-width=\"0.5\" stroke-linecap=\"round\" transform=\"translate(0 -0.5)\"/></g><g transform=\"translate(96 108) rotate(-18)\"><path d=\"M0 0 q1.6 -4 3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0\" fill=\"none\" stroke=\"#7a2410\" stroke-width=\"2.8\" stroke-linecap=\"round\" opacity=\"0.55\"/><path d=\"M0 0 q1.6 -4 3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0\" fill=\"none\" stroke=\"#d9512c\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><path d=\"M0 0 q1.6 -4 3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0 t3.3 0\" fill=\"none\" stroke=\"#ffb08a\" stroke-width=\"0.5\" stroke-linecap=\"round\" transform=\"translate(0 -0.5)\"/></g><g transform=\"translate(84 96) rotate(30)\"><path d=\"M0 0 q1.1 -3.5 2.3 0 t2.3 0 t2.3 0 t2.3 0 t2.3 0 t2.3 0 t2.3 0 t2.3 0\" fill=\"none\" stroke=\"#7a2410\" stroke-width=\"2.8\" stroke-linecap=\"round\" opacity=\"0.55\"/><path d=\"M0 0 q1.1 -3.5 2.3 0 t2.3 0 t2.3 0 t2.3 0 t2.3 0 t2.3 0 t2.3 0 t2.3 0\" fill=\"none\" stroke=\"#d9512c\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><path d=\"M0 0 q1.1 -3.5 2.3 0 t2.3 0 t2.3 0 t2.3 0 t2.3 0 t2.3 0 t2.3 0 t2.3 0\" fill=\"none\" stroke=\"#ffb08a\" stroke-width=\"0.5\" stroke-linecap=\"round\" transform=\"translate(0 -0.5)\"/></g><ellipse cx=\"70\" cy=\"58\" rx=\"14\" ry=\"6\" fill=\"#fff\" opacity=\"0.22\" filter=\"url(#u4pg-figVirus-b1)\" transform=\"rotate(-35 70 58)\"/><line x1=\"138\" y1=\"40\" x2=\"194\" y2=\"24\" stroke=\"#0b1524\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\"0.7\"/><line x1=\"138\" y1=\"40\" x2=\"194\" y2=\"24\" stroke=\"#ffffff\" stroke-width=\"0.7\" stroke-linecap=\"round\"/><circle cx=\"138\" cy=\"40\" r=\"1.4\" fill=\"#ffffff\"/><line x1=\"141\" y1=\"80\" x2=\"194\" y2=\"72\" stroke=\"#0b1524\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\"0.7\"/><line x1=\"141\" y1=\"80\" x2=\"194\" y2=\"72\" stroke=\"#ffffff\" stroke-width=\"0.7\" stroke-linecap=\"round\"/><circle cx=\"141\" cy=\"80\" r=\"1.4\" fill=\"#ffffff\"/><line x1=\"124\" y1=\"92\" x2=\"194\" y2=\"120\" stroke=\"#0b1524\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\"0.7\"/><line x1=\"124\" y1=\"92\" x2=\"194\" y2=\"120\" stroke=\"#ffffff\" stroke-width=\"0.7\" stroke-linecap=\"round\"/><circle cx=\"124\" cy=\"92\" r=\"1.4\" fill=\"#ffffff\"/><text x=\"198\" y=\"25.5\" text-anchor=\"start\" fill=\"#ffffff\" stroke=\"#0b1524\" stroke-width=\"2.6\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"gai\">peg</text><text x=\"198\" y=\"73.5\" text-anchor=\"start\" fill=\"#ffffff\" stroke=\"#0b1524\" stroke-width=\"2.6\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"vỏ làm bằng protein\">coat made of protein</text><text x=\"198\" y=\"121.5\" text-anchor=\"start\" fill=\"#ffffff\" stroke=\"#0b1524\" stroke-width=\"2.6\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"các sợi RNA (chỉ dẫn mã hoá)\">RNA threads (coded instructions)</text><text x=\"195\" y=\"152\" text-anchor=\"start\" fill=\"#cfe6f5\" stroke=\"#0b1524\" stroke-width=\"2.6\" stroke-linejoin=\"round\" paint-order=\"stroke\" font-size=\"9\" data-vi=\"không có màng tế bào, không có tế bào chất\">no cell membrane, no cytoplasm</text></g></svg>";

  var figReplicate = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 405 132\" font-family=\"sans-serif\" font-size=\"10\"><defs><radialGradient id=\"u4pg-figReplicate-bg\" gradientUnits=\"userSpaceOnUse\" cx=\"162\" cy=\"52.800000000000004\" r=\"303.75\"><stop offset=\"0\" stop-color=\"#27506e\"/><stop offset=\"0.6\" stop-color=\"#14304a\"/><stop offset=\"1\" stop-color=\"#0a1a2c\"/></radialGradient><radialGradient id=\"u4pg-figReplicate-coat\" cx=\"0.32\" cy=\"0.3\" r=\"0.8\"><stop offset=\"0\" stop-color=\"#d6fff3\"/><stop offset=\"0.45\" stop-color=\"#63cdb6\"/><stop offset=\"1\" stop-color=\"#1d6f66\"/></radialGradient><radialGradient id=\"u4pg-figReplicate-core\" cx=\"0.62\" cy=\"0.66\" r=\"0.75\"><stop offset=\"0\" stop-color=\"#ffd59a\"/><stop offset=\"0.6\" stop-color=\"#f2a55a\"/><stop offset=\"1\" stop-color=\"#9c5220\"/></radialGradient><radialGradient id=\"u4pg-figReplicate-knob\" cx=\"0.32\" cy=\"0.3\" r=\"0.8\"><stop offset=\"0\" stop-color=\"#eafff9\"/><stop offset=\"0.5\" stop-color=\"#7fd9c4\"/><stop offset=\"1\" stop-color=\"#24766c\"/></radialGradient><radialGradient id=\"u4pg-figReplicate-cell\" cx=\"0.36\" cy=\"0.3\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#e9f6ff\"/><stop offset=\"0.55\" stop-color=\"#a9cfee\"/><stop offset=\"1\" stop-color=\"#4f86b8\"/></radialGradient><radialGradient id=\"u4pg-figReplicate-nuc\" cx=\"0.32\" cy=\"0.3\" r=\"0.85\"><stop offset=\"0\" stop-color=\"#c9a6f0\"/><stop offset=\"0.5\" stop-color=\"#7d4fb8\"/><stop offset=\"1\" stop-color=\"#3b1f66\"/></radialGradient><filter id=\"u4pg-figReplicate-gran\" x=\"0\" y=\"0\" width=\"1\" height=\"1\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.35\" numOctaves=\"3\" seed=\"5\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.1 0 0 0 0 0.25 0 0 0 0 0.45 1.1 0 0 0 -0.5\"/><feComposite operator=\"in\" in2=\"SourceGraphic\"/></filter><filter id=\"u4pg-figReplicate-b1\" x=\"-40%\" y=\"-40%\" width=\"180%\" height=\"180%\"><feGaussianBlur stdDeviation=\"1\"/></filter><filter id=\"u4pg-figReplicate-b4\" x=\"-70%\" y=\"-70%\" width=\"240%\" height=\"240%\"><feGaussianBlur stdDeviation=\"4\"/></filter><clipPath id=\"u4pg-figReplicate-clip\"><rect x=\"0\" y=\"0\" width=\"405\" height=\"132\" rx=\"9\"/></clipPath></defs><g clip-path=\"url(#u4pg-figReplicate-clip)\"><rect x=\"0\" y=\"0\" width=\"405\" height=\"132\" fill=\"url(#u4pg-figReplicate-bg)\"/><circle cx=\"0\" cy=\"24.3\" r=\"13.6\" fill=\"#9fd0f0\" opacity=\"0\"/><circle cx=\"321.9\" cy=\"128.1\" r=\"9.1\" fill=\"#9fd0f0\" opacity=\"0\"/><circle cx=\"46\" cy=\"54.4\" r=\"9.4\" fill=\"#9fd0f0\" opacity=\"0.1\"/><circle cx=\"193.9\" cy=\"41.1\" r=\"9.8\" fill=\"#9fd0f0\" opacity=\"0.1\"/><circle cx=\"16.3\" cy=\"9.1\" r=\"9.4\" fill=\"#9fd0f0\" opacity=\"0.1\"/><circle cx=\"306.7\" cy=\"23.9\" r=\"7.6\" fill=\"#9fd0f0\" opacity=\"0\"/><circle cx=\"249.3\" cy=\"98\" r=\"13.9\" fill=\"#9fd0f0\" opacity=\"0.1\"/><circle cx=\"301.3\" cy=\"41\" r=\"6.3\" fill=\"#9fd0f0\" opacity=\"0.1\"/><circle cx=\"146.6\" cy=\"56.4\" r=\"11.5\" fill=\"#9fd0f0\" opacity=\"0.1\"/><circle cx=\"12\" cy=\"16\" r=\"7\" fill=\"#f4c542\" stroke=\"#0b1524\" stroke-width=\"0.6\"/><text x=\"12\" y=\"19.5\" text-anchor=\"middle\" fill=\"#1b1300\" font-weight=\"bold\" font-size=\"9\" data-vi=\"1\">1</text><text x=\"24\" y=\"19.5\" text-anchor=\"start\" fill=\"#ffffff\" stroke=\"#0b1524\" stroke-width=\"2.6\" stroke-linejoin=\"round\" paint-order=\"stroke\" font-size=\"9\" data-vi=\"bám vào\">sticks on</text><circle cx=\"112\" cy=\"16\" r=\"7\" fill=\"#f4c542\" stroke=\"#0b1524\" stroke-width=\"0.6\"/><text x=\"112\" y=\"19.5\" text-anchor=\"middle\" fill=\"#1b1300\" font-weight=\"bold\" font-size=\"9\" data-vi=\"2\">2</text><text x=\"124\" y=\"19.5\" text-anchor=\"start\" fill=\"#ffffff\" stroke=\"#0b1524\" stroke-width=\"2.6\" stroke-linejoin=\"round\" paint-order=\"stroke\" font-size=\"9\" data-vi=\"vỡ ra\">bursts open</text><circle cx=\"212\" cy=\"16\" r=\"7\" fill=\"#f4c542\" stroke=\"#0b1524\" stroke-width=\"0.6\"/><text x=\"212\" y=\"19.5\" text-anchor=\"middle\" fill=\"#1b1300\" font-weight=\"bold\" font-size=\"9\" data-vi=\"3\">3</text><text x=\"224\" y=\"19.5\" text-anchor=\"start\" fill=\"#ffffff\" stroke=\"#0b1524\" stroke-width=\"2.6\" stroke-linejoin=\"round\" paint-order=\"stroke\" font-size=\"9\" data-vi=\"tạo bản sao\">copies made</text><circle cx=\"312\" cy=\"16\" r=\"7\" fill=\"#f4c542\" stroke=\"#0b1524\" stroke-width=\"0.6\"/><text x=\"312\" y=\"19.5\" text-anchor=\"middle\" fill=\"#1b1300\" font-weight=\"bold\" font-size=\"9\" data-vi=\"4\">4</text><text x=\"324\" y=\"19.5\" text-anchor=\"start\" fill=\"#ffffff\" stroke=\"#0b1524\" stroke-width=\"2.6\" stroke-linejoin=\"round\" paint-order=\"stroke\" font-size=\"9\" data-vi=\"tế bào chết\">cell dies</text><path d=\"M87.6 84 C87 89.3 84.9 94.8 80.7 99.1 C76.5 103.3 69.4 107.8 62.2 109.4 C55.1 111.1 45.5 110.4 38.1 108.8 C30.6 107.2 22.5 104 17.6 99.9 C12.7 95.8 8.6 89.3 8.6 84 C8.7 78.7 12.9 72.3 17.8 68.2 C22.8 64.2 31 61.1 38.3 59.7 C45.6 58.3 54.1 58.4 61.7 59.7 C69.4 60.9 79.9 63.2 84.2 67.2 C88.5 71.3 88.2 78.7 87.6 84 Z\" fill=\"#06101c\" opacity=\"0.5\" filter=\"url(#u4pg-figReplicate-b4)\" transform=\"translate(3 4)\"/><path d=\"M87.6 84 C87 89.3 84.9 94.8 80.7 99.1 C76.5 103.3 69.4 107.8 62.2 109.4 C55.1 111.1 45.5 110.4 38.1 108.8 C30.6 107.2 22.5 104 17.6 99.9 C12.7 95.8 8.6 89.3 8.6 84 C8.7 78.7 12.9 72.3 17.8 68.2 C22.8 64.2 31 61.1 38.3 59.7 C45.6 58.3 54.1 58.4 61.7 59.7 C69.4 60.9 79.9 63.2 84.2 67.2 C88.5 71.3 88.2 78.7 87.6 84 Z\" fill=\"url(#u4pg-figReplicate-cell)\" opacity=\"0.95\"/><path d=\"M87.6 84 C87 89.3 84.9 94.8 80.7 99.1 C76.5 103.3 69.4 107.8 62.2 109.4 C55.1 111.1 45.5 110.4 38.1 108.8 C30.6 107.2 22.5 104 17.6 99.9 C12.7 95.8 8.6 89.3 8.6 84 C8.7 78.7 12.9 72.3 17.8 68.2 C22.8 64.2 31 61.1 38.3 59.7 C45.6 58.3 54.1 58.4 61.7 59.7 C69.4 60.9 79.9 63.2 84.2 67.2 C88.5 71.3 88.2 78.7 87.6 84 Z\" fill=\"#000\" filter=\"url(#u4pg-figReplicate-gran)\" opacity=\"0.7\"/><path d=\"M87.6 84 C87 89.3 84.9 94.8 80.7 99.1 C76.5 103.3 69.4 107.8 62.2 109.4 C55.1 111.1 45.5 110.4 38.1 108.8 C30.6 107.2 22.5 104 17.6 99.9 C12.7 95.8 8.6 89.3 8.6 84 C8.7 78.7 12.9 72.3 17.8 68.2 C22.8 64.2 31 61.1 38.3 59.7 C45.6 58.3 54.1 58.4 61.7 59.7 C69.4 60.9 79.9 63.2 84.2 67.2 C88.5 71.3 88.2 78.7 87.6 84 Z\" fill=\"none\" stroke=\"#e4f3ff\" stroke-width=\"1.6\" opacity=\"0.9\"/><path d=\"M87.6 84 C87 89.3 84.9 94.8 80.7 99.1 C76.5 103.3 69.4 107.8 62.2 109.4 C55.1 111.1 45.5 110.4 38.1 108.8 C30.6 107.2 22.5 104 17.6 99.9 C12.7 95.8 8.6 89.3 8.6 84 C8.7 78.7 12.9 72.3 17.8 68.2 C22.8 64.2 31 61.1 38.3 59.7 C45.6 58.3 54.1 58.4 61.7 59.7 C69.4 60.9 79.9 63.2 84.2 67.2 C88.5 71.3 88.2 78.7 87.6 84 Z\" fill=\"none\" stroke=\"#2c5f8f\" stroke-width=\"0.5\"/><path d=\"M55.9 57.3L59.1 57.9M54.2 59.8L56 62.5M51.2 60.4L50.6 63.6M48.7 58.7L46 60.5M48.1 55.7L44.9 55.1M49.8 53.2L48 50.5M52.8 52.6L53.4 49.4M55.3 54.3L58 52.5\" stroke=\"#2f8f82\" stroke-width=\"0.8\"/><path d=\"M59.1 57.9h.1M56 62.5h.1M50.6 63.6h.1M46 60.5h.1M44.9 55.1h.1M48 50.5h.1M53.4 49.4h.1M58 52.5h.1\" stroke=\"#9fe6d4\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"52\" cy=\"56.5\" r=\"5\" fill=\"url(#u4pg-figReplicate-coat)\"/><circle cx=\"52\" cy=\"56.5\" r=\"3.2\" fill=\"url(#u4pg-figReplicate-core)\"/><path d=\"M187.6 84 C187.1 89.3 185.3 95 181.1 99.3 C176.9 103.6 169.6 108 162.4 109.7 C155.1 111.5 144.7 111.6 137.6 109.9 C130.4 108.1 123.9 103.3 119.4 99 C115 94.7 111.1 89.1 111 84 C110.9 78.9 114.4 73.2 118.8 68.7 C123.1 64.2 129.7 59 137 57.1 C144.4 55.1 155.2 55.3 163 57 C170.8 58.7 179.9 62.8 184 67.3 C188.1 71.8 188.1 78.7 187.6 84 Z\" fill=\"#06101c\" opacity=\"0.5\" filter=\"url(#u4pg-figReplicate-b4)\" transform=\"translate(3 4)\"/><path d=\"M187.6 84 C187.1 89.3 185.3 95 181.1 99.3 C176.9 103.6 169.6 108 162.4 109.7 C155.1 111.5 144.7 111.6 137.6 109.9 C130.4 108.1 123.9 103.3 119.4 99 C115 94.7 111.1 89.1 111 84 C110.9 78.9 114.4 73.2 118.8 68.7 C123.1 64.2 129.7 59 137 57.1 C144.4 55.1 155.2 55.3 163 57 C170.8 58.7 179.9 62.8 184 67.3 C188.1 71.8 188.1 78.7 187.6 84 Z\" fill=\"url(#u4pg-figReplicate-cell)\" opacity=\"0.95\"/><path d=\"M187.6 84 C187.1 89.3 185.3 95 181.1 99.3 C176.9 103.6 169.6 108 162.4 109.7 C155.1 111.5 144.7 111.6 137.6 109.9 C130.4 108.1 123.9 103.3 119.4 99 C115 94.7 111.1 89.1 111 84 C110.9 78.9 114.4 73.2 118.8 68.7 C123.1 64.2 129.7 59 137 57.1 C144.4 55.1 155.2 55.3 163 57 C170.8 58.7 179.9 62.8 184 67.3 C188.1 71.8 188.1 78.7 187.6 84 Z\" fill=\"#000\" filter=\"url(#u4pg-figReplicate-gran)\" opacity=\"0.7\"/><path d=\"M187.6 84 C187.1 89.3 185.3 95 181.1 99.3 C176.9 103.6 169.6 108 162.4 109.7 C155.1 111.5 144.7 111.6 137.6 109.9 C130.4 108.1 123.9 103.3 119.4 99 C115 94.7 111.1 89.1 111 84 C110.9 78.9 114.4 73.2 118.8 68.7 C123.1 64.2 129.7 59 137 57.1 C144.4 55.1 155.2 55.3 163 57 C170.8 58.7 179.9 62.8 184 67.3 C188.1 71.8 188.1 78.7 187.6 84 Z\" fill=\"none\" stroke=\"#e4f3ff\" stroke-width=\"1.6\" opacity=\"0.9\"/><path d=\"M187.6 84 C187.1 89.3 185.3 95 181.1 99.3 C176.9 103.6 169.6 108 162.4 109.7 C155.1 111.5 144.7 111.6 137.6 109.9 C130.4 108.1 123.9 103.3 119.4 99 C115 94.7 111.1 89.1 111 84 C110.9 78.9 114.4 73.2 118.8 68.7 C123.1 64.2 129.7 59 137 57.1 C144.4 55.1 155.2 55.3 163 57 C170.8 58.7 179.9 62.8 184 67.3 C188.1 71.8 188.1 78.7 187.6 84 Z\" fill=\"none\" stroke=\"#2c5f8f\" stroke-width=\"0.5\"/><path d=\"M138 78 a7 7 0 0 1 9 -6\" fill=\"none\" stroke=\"#63cdb6\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M156 73 a7 7 0 0 1 4 9\" fill=\"none\" stroke=\"#63cdb6\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M140 86 a7 7 0 0 0 5 4\" fill=\"none\" stroke=\"#63cdb6\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><g transform=\"translate(140 97) rotate(0)\"><path d=\"M0 0 q1.4 -3.5 2.8 0 t2.8 0 t2.8 0 t2.8 0 t2.8 0 t2.8 0 t2.8 0 t2.8 0\" fill=\"none\" stroke=\"#7a2410\" stroke-width=\"2.4\" stroke-linecap=\"round\" opacity=\"0.55\"/><path d=\"M0 0 q1.4 -3.5 2.8 0 t2.8 0 t2.8 0 t2.8 0 t2.8 0 t2.8 0 t2.8 0 t2.8 0\" fill=\"none\" stroke=\"#d9512c\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><path d=\"M0 0 q1.4 -3.5 2.8 0 t2.8 0 t2.8 0 t2.8 0 t2.8 0 t2.8 0 t2.8 0 t2.8 0\" fill=\"none\" stroke=\"#ffb08a\" stroke-width=\"0.4\" stroke-linecap=\"round\" transform=\"translate(0 -0.5)\"/></g><g transform=\"translate(150 80) rotate(25)\"><path d=\"M0 0 q0.8 -2.5 1.5 0 t1.5 0 t1.5 0 t1.5 0 t1.5 0 t1.5 0 t1.5 0 t1.5 0\" fill=\"none\" stroke=\"#7a2410\" stroke-width=\"2.2\" stroke-linecap=\"round\" opacity=\"0.55\"/><path d=\"M0 0 q0.8 -2.5 1.5 0 t1.5 0 t1.5 0 t1.5 0 t1.5 0 t1.5 0 t1.5 0 t1.5 0\" fill=\"none\" stroke=\"#d9512c\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><path d=\"M0 0 q0.8 -2.5 1.5 0 t1.5 0 t1.5 0 t1.5 0 t1.5 0 t1.5 0 t1.5 0 t1.5 0\" fill=\"none\" stroke=\"#ffb08a\" stroke-width=\"0.4\" stroke-linecap=\"round\" transform=\"translate(0 -0.5)\"/></g><path d=\"M287.6 84 C288 89.3 287.6 96 283.4 100.4 C279.2 104.7 270 108.6 262.5 109.9 C255 111.3 245.7 110 238.3 108.3 C230.9 106.6 222.9 103.8 217.9 99.7 C212.8 95.7 208.2 89.4 208 84 C207.8 78.6 211.5 71.7 216.6 67.6 C221.6 63.6 230.8 61 238.3 59.7 C245.8 58.4 254.6 58.1 261.7 59.6 C268.8 61.1 276.7 64.7 281 68.8 C285.3 72.9 287.2 78.7 287.6 84 Z\" fill=\"#06101c\" opacity=\"0.5\" filter=\"url(#u4pg-figReplicate-b4)\" transform=\"translate(3 4)\"/><path d=\"M287.6 84 C288 89.3 287.6 96 283.4 100.4 C279.2 104.7 270 108.6 262.5 109.9 C255 111.3 245.7 110 238.3 108.3 C230.9 106.6 222.9 103.8 217.9 99.7 C212.8 95.7 208.2 89.4 208 84 C207.8 78.6 211.5 71.7 216.6 67.6 C221.6 63.6 230.8 61 238.3 59.7 C245.8 58.4 254.6 58.1 261.7 59.6 C268.8 61.1 276.7 64.7 281 68.8 C285.3 72.9 287.2 78.7 287.6 84 Z\" fill=\"url(#u4pg-figReplicate-cell)\" opacity=\"0.95\"/><path d=\"M287.6 84 C288 89.3 287.6 96 283.4 100.4 C279.2 104.7 270 108.6 262.5 109.9 C255 111.3 245.7 110 238.3 108.3 C230.9 106.6 222.9 103.8 217.9 99.7 C212.8 95.7 208.2 89.4 208 84 C207.8 78.6 211.5 71.7 216.6 67.6 C221.6 63.6 230.8 61 238.3 59.7 C245.8 58.4 254.6 58.1 261.7 59.6 C268.8 61.1 276.7 64.7 281 68.8 C285.3 72.9 287.2 78.7 287.6 84 Z\" fill=\"#000\" filter=\"url(#u4pg-figReplicate-gran)\" opacity=\"0.7\"/><path d=\"M287.6 84 C288 89.3 287.6 96 283.4 100.4 C279.2 104.7 270 108.6 262.5 109.9 C255 111.3 245.7 110 238.3 108.3 C230.9 106.6 222.9 103.8 217.9 99.7 C212.8 95.7 208.2 89.4 208 84 C207.8 78.6 211.5 71.7 216.6 67.6 C221.6 63.6 230.8 61 238.3 59.7 C245.8 58.4 254.6 58.1 261.7 59.6 C268.8 61.1 276.7 64.7 281 68.8 C285.3 72.9 287.2 78.7 287.6 84 Z\" fill=\"none\" stroke=\"#e4f3ff\" stroke-width=\"1.6\" opacity=\"0.9\"/><path d=\"M287.6 84 C288 89.3 287.6 96 283.4 100.4 C279.2 104.7 270 108.6 262.5 109.9 C255 111.3 245.7 110 238.3 108.3 C230.9 106.6 222.9 103.8 217.9 99.7 C212.8 95.7 208.2 89.4 208 84 C207.8 78.6 211.5 71.7 216.6 67.6 C221.6 63.6 230.8 61 238.3 59.7 C245.8 58.4 254.6 58.1 261.7 59.6 C268.8 61.1 276.7 64.7 281 68.8 C285.3 72.9 287.2 78.7 287.6 84 Z\" fill=\"none\" stroke=\"#2c5f8f\" stroke-width=\"0.5\"/><path d=\"M231.9 74.8L235.1 75.4M230.2 77.3L232 80M227.2 77.9L226.6 81.1M224.7 76.2L222 78M224.1 73.2L220.9 72.6M225.8 70.7L224 68M228.8 70.1L229.4 66.9M231.3 71.8L234 70\" stroke=\"#2f8f82\" stroke-width=\"0.8\"/><path d=\"M235.1 75.4h.1M232 80h.1M226.6 81.1h.1M222 78h.1M220.9 72.6h.1M224 68h.1M229.4 66.9h.1M234 70h.1\" stroke=\"#9fe6d4\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"228\" cy=\"74\" r=\"5\" fill=\"url(#u4pg-figReplicate-coat)\"/><circle cx=\"228\" cy=\"74\" r=\"3.2\" fill=\"url(#u4pg-figReplicate-core)\"/><path d=\"M250.8 71.2L253.9 72.1M248.9 73.5L250.4 76.4M245.8 73.8L244.9 76.9M243.5 71.9L240.6 73.4M243.2 68.8L240.1 67.9M245.1 66.5L243.6 63.6M248.2 66.2L249.1 63.1M250.5 68.1L253.4 66.6\" stroke=\"#2f8f82\" stroke-width=\"0.8\"/><path d=\"M253.9 72.1h.1M250.4 76.4h.1M244.9 76.9h.1M240.6 73.4h.1M240.1 67.9h.1M243.6 63.6h.1M249.1 63.1h.1M253.4 66.6h.1\" stroke=\"#9fe6d4\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"247\" cy=\"70\" r=\"5\" fill=\"url(#u4pg-figReplicate-coat)\"/><circle cx=\"247\" cy=\"70\" r=\"3.2\" fill=\"url(#u4pg-figReplicate-core)\"/><path d=\"M271.3 78.3L273.9 80.1M268.7 79.9L269.3 83.1M265.7 79.3L263.9 81.9M264.1 76.7L260.9 77.3M264.7 73.7L262.1 71.9M267.3 72.1L266.7 68.9M270.3 72.7L272.1 70.1M271.9 75.3L275.1 74.7\" stroke=\"#2f8f82\" stroke-width=\"0.8\"/><path d=\"M273.9 80.1h.1M269.3 83.1h.1M263.9 81.9h.1M260.9 77.3h.1M262.1 71.9h.1M266.7 68.9h.1M272.1 70.1h.1M275.1 74.7h.1\" stroke=\"#9fe6d4\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"268\" cy=\"76\" r=\"5\" fill=\"url(#u4pg-figReplicate-coat)\"/><circle cx=\"268\" cy=\"76\" r=\"3.2\" fill=\"url(#u4pg-figReplicate-core)\"/><path d=\"M235.5 96.1L237.5 98.6M232.5 97L232.2 100.2M229.9 95.5L227.4 97.5M229 92.5L225.8 92.2M230.5 89.9L228.5 87.4M233.5 89L233.8 85.8M236.1 90.5L238.6 88.5M237 93.5L240.2 93.8\" stroke=\"#2f8f82\" stroke-width=\"0.8\"/><path d=\"M237.5 98.6h.1M232.2 100.2h.1M227.4 97.5h.1M225.8 92.2h.1M228.5 87.4h.1M233.8 85.8h.1M238.6 88.5h.1M240.2 93.8h.1\" stroke=\"#9fe6d4\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"233\" cy=\"93\" r=\"5\" fill=\"url(#u4pg-figReplicate-coat)\"/><circle cx=\"233\" cy=\"93\" r=\"3.2\" fill=\"url(#u4pg-figReplicate-core)\"/><path d=\"M253.4 99.7L254.6 102.7M250.4 99.7L249.1 102.6M248.3 97.4L245.3 98.6M248.3 94.4L245.4 93.1M250.6 92.3L249.4 89.3M253.6 92.3L254.9 89.4M255.7 94.6L258.7 93.4M255.7 97.6L258.6 98.9\" stroke=\"#2f8f82\" stroke-width=\"0.8\"/><path d=\"M254.6 102.7h.1M249.1 102.6h.1M245.3 98.6h.1M245.4 93.1h.1M249.4 89.3h.1M254.9 89.4h.1M258.7 93.4h.1M258.6 98.9h.1\" stroke=\"#9fe6d4\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"252\" cy=\"96\" r=\"5\" fill=\"url(#u4pg-figReplicate-coat)\"/><circle cx=\"252\" cy=\"96\" r=\"3.2\" fill=\"url(#u4pg-figReplicate-core)\"/><path d=\"M272.3 96L272.5 99.2M269.4 95L267.3 97.4M268 92.3L264.8 92.5M269 89.4L266.6 87.3M271.7 88L271.5 84.8M274.6 89L276.7 86.6M276 91.7L279.2 91.5M275 94.6L277.4 96.7\" stroke=\"#2f8f82\" stroke-width=\"0.8\"/><path d=\"M272.5 99.2h.1M267.3 97.4h.1M264.8 92.5h.1M266.6 87.3h.1M271.5 84.8h.1M276.7 86.6h.1M279.2 91.5h.1M277.4 96.7h.1\" stroke=\"#9fe6d4\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"272\" cy=\"92\" r=\"5\" fill=\"url(#u4pg-figReplicate-coat)\"/><circle cx=\"272\" cy=\"92\" r=\"3.2\" fill=\"url(#u4pg-figReplicate-core)\"/><path d=\"M386 84 C386 89.1 385.2 95 381.3 99.4 C377.4 103.8 370 108.7 362.7 110.4 C355.4 112.2 345.3 111.6 337.5 110 C329.6 108.4 320.2 105.2 315.5 100.9 C310.9 96.6 309.1 89.4 309.6 84 C310.2 78.6 313.9 72.7 318.7 68.6 C323.5 64.6 331.2 61.4 338.4 59.9 C345.6 58.4 354.5 58.3 361.7 59.7 C368.9 61.2 377.4 64.5 381.5 68.6 C385.5 72.6 386 78.9 386 84 Z\" fill=\"#06101c\" opacity=\"0.5\" filter=\"url(#u4pg-figReplicate-b4)\" transform=\"translate(3 4)\"/><path d=\"M386 84 C386 89.1 385.2 95 381.3 99.4 C377.4 103.8 370 108.7 362.7 110.4 C355.4 112.2 345.3 111.6 337.5 110 C329.6 108.4 320.2 105.2 315.5 100.9 C310.9 96.6 309.1 89.4 309.6 84 C310.2 78.6 313.9 72.7 318.7 68.6 C323.5 64.6 331.2 61.4 338.4 59.9 C345.6 58.4 354.5 58.3 361.7 59.7 C368.9 61.2 377.4 64.5 381.5 68.6 C385.5 72.6 386 78.9 386 84 Z\" fill=\"url(#u4pg-figReplicate-cell)\" opacity=\"0.55\"/><path d=\"M386 84 C386 89.1 385.2 95 381.3 99.4 C377.4 103.8 370 108.7 362.7 110.4 C355.4 112.2 345.3 111.6 337.5 110 C329.6 108.4 320.2 105.2 315.5 100.9 C310.9 96.6 309.1 89.4 309.6 84 C310.2 78.6 313.9 72.7 318.7 68.6 C323.5 64.6 331.2 61.4 338.4 59.9 C345.6 58.4 354.5 58.3 361.7 59.7 C368.9 61.2 377.4 64.5 381.5 68.6 C385.5 72.6 386 78.9 386 84 Z\" fill=\"#000\" filter=\"url(#u4pg-figReplicate-gran)\" opacity=\"0.7\"/><path d=\"M386 84 C386 89.1 385.2 95 381.3 99.4 C377.4 103.8 370 108.7 362.7 110.4 C355.4 112.2 345.3 111.6 337.5 110 C329.6 108.4 320.2 105.2 315.5 100.9 C310.9 96.6 309.1 89.4 309.6 84 C310.2 78.6 313.9 72.7 318.7 68.6 C323.5 64.6 331.2 61.4 338.4 59.9 C345.6 58.4 354.5 58.3 361.7 59.7 C368.9 61.2 377.4 64.5 381.5 68.6 C385.5 72.6 386 78.9 386 84 Z\" fill=\"none\" stroke=\"#e4f3ff\" stroke-width=\"1.6\" opacity=\"0.9\" stroke-dasharray=\"5 4\"/><path d=\"M386 84 C386 89.1 385.2 95 381.3 99.4 C377.4 103.8 370 108.7 362.7 110.4 C355.4 112.2 345.3 111.6 337.5 110 C329.6 108.4 320.2 105.2 315.5 100.9 C310.9 96.6 309.1 89.4 309.6 84 C310.2 78.6 313.9 72.7 318.7 68.6 C323.5 64.6 331.2 61.4 338.4 59.9 C345.6 58.4 354.5 58.3 361.7 59.7 C368.9 61.2 377.4 64.5 381.5 68.6 C385.5 72.6 386 78.9 386 84 Z\" fill=\"none\" stroke=\"#2c5f8f\" stroke-width=\"0.5\" stroke-dasharray=\"5 4\"/><path d=\"M321.9 44.8L325.1 45.4M320.2 47.3L322 50M317.2 47.9L316.6 51.1M314.7 46.2L312 48M314.1 43.2L310.9 42.6M315.8 40.7L314 38M318.8 40.1L319.4 36.9M321.3 41.8L324 40\" stroke=\"#2f8f82\" stroke-width=\"0.8\"/><path d=\"M325.1 45.4h.1M322 50h.1M316.6 51.1h.1M312 48h.1M310.9 42.6h.1M314 38h.1M319.4 36.9h.1M324 40h.1\" stroke=\"#9fe6d4\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"318\" cy=\"44\" r=\"5\" fill=\"url(#u4pg-figReplicate-coat)\"/><circle cx=\"318\" cy=\"44\" r=\"3.2\" fill=\"url(#u4pg-figReplicate-core)\"/><path d=\"M349.7 41.6L352.6 42.8M347.5 43.7L348.7 46.7M344.4 43.7L343.2 46.6M342.3 41.5L339.3 42.7M342.3 38.4L339.4 37.2M344.5 36.3L343.3 33.3M347.6 36.3L348.8 33.4M349.7 38.5L352.7 37.3\" stroke=\"#2f8f82\" stroke-width=\"0.8\"/><path d=\"M352.6 42.8h.1M348.7 46.7h.1M343.2 46.6h.1M339.3 42.7h.1M339.4 37.2h.1M343.3 33.3h.1M348.8 33.4h.1M352.7 37.3h.1\" stroke=\"#9fe6d4\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"346\" cy=\"40\" r=\"5\" fill=\"url(#u4pg-figReplicate-coat)\"/><circle cx=\"346\" cy=\"40\" r=\"3.2\" fill=\"url(#u4pg-figReplicate-core)\"/><path d=\"M376.8 48.9L379 51.2M373.9 50L373.9 53.2M371.1 48.8L368.8 51M370 45.9L366.8 45.9M371.2 43.1L369 40.8M374.1 42L374.1 38.8M376.9 43.2L379.2 41M378 46.1L381.2 46.1\" stroke=\"#2f8f82\" stroke-width=\"0.8\"/><path d=\"M379 51.2h.1M373.9 53.2h.1M368.8 51h.1M366.8 45.9h.1M369 40.8h.1M374.1 38.8h.1M379.2 41h.1M381.2 46.1h.1\" stroke=\"#9fe6d4\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"374\" cy=\"46\" r=\"5\" fill=\"url(#u4pg-figReplicate-coat)\"/><circle cx=\"374\" cy=\"46\" r=\"3.2\" fill=\"url(#u4pg-figReplicate-core)\"/><path d=\"M395.4 69.7L396.6 72.7M392.4 69.7L391.1 72.6M390.3 67.4L387.3 68.6M390.3 64.4L387.4 63.1M392.6 62.3L391.4 59.3M395.6 62.3L396.9 59.4M397.7 64.6L400.7 63.4M397.7 67.6L400.6 68.9\" stroke=\"#2f8f82\" stroke-width=\"0.8\"/><path d=\"M396.6 72.7h.1M391.1 72.6h.1M387.3 68.6h.1M387.4 63.1h.1M391.4 59.3h.1M396.9 59.4h.1M400.7 63.4h.1M400.6 68.9h.1\" stroke=\"#9fe6d4\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"394\" cy=\"66\" r=\"5\" fill=\"url(#u4pg-figReplicate-coat)\"/><circle cx=\"394\" cy=\"66\" r=\"3.2\" fill=\"url(#u4pg-figReplicate-core)\"/><path d=\"M395.9 104L395.8 107.2M393.1 102.7L390.8 104.9M392 99.9L388.8 99.8M393.3 97.1L391.1 94.8M396.1 96L396.2 92.8M398.9 97.3L401.2 95.1M400 100.1L403.2 100.2M398.7 102.9L400.9 105.2\" stroke=\"#2f8f82\" stroke-width=\"0.8\"/><path d=\"M395.8 107.2h.1M390.8 104.9h.1M388.8 99.8h.1M391.1 94.8h.1M396.2 92.8h.1M401.2 95.1h.1M403.2 100.2h.1M400.9 105.2h.1\" stroke=\"#9fe6d4\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"396\" cy=\"100\" r=\"5\" fill=\"url(#u4pg-figReplicate-coat)\"/><circle cx=\"396\" cy=\"100\" r=\"3.2\" fill=\"url(#u4pg-figReplicate-core)\"/><path d=\"M303.3 106.6L302 109.5M301.3 104.4L298.3 105.5M301.4 101.3L298.5 100M303.6 99.3L302.5 96.3M306.7 99.4L308 96.5M308.7 101.6L311.7 100.5M308.6 104.7L311.5 106M306.4 106.7L307.5 109.7\" stroke=\"#2f8f82\" stroke-width=\"0.8\"/><path d=\"M302 109.5h.1M298.3 105.5h.1M298.5 100h.1M302.5 96.3h.1M308 96.5h.1M311.7 100.5h.1M311.5 106h.1M307.5 109.7h.1\" stroke=\"#9fe6d4\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"305\" cy=\"103\" r=\"5\" fill=\"url(#u4pg-figReplicate-coat)\"/><circle cx=\"305\" cy=\"103\" r=\"3.2\" fill=\"url(#u4pg-figReplicate-core)\"/><path d=\"M335.1 76.7L332.7 78.9M334 73.8L330.8 73.7M335.3 71.1L333.1 68.7M338.2 70L338.3 66.8M340.9 71.3L343.3 69.1M342 74.2L345.2 74.3M340.7 76.9L342.9 79.3M337.8 78L337.7 81.2\" stroke=\"#2f8f82\" stroke-width=\"0.8\"/><path d=\"M332.7 78.9h.1M330.8 73.7h.1M333.1 68.7h.1M338.3 66.8h.1M343.3 69.1h.1M345.2 74.3h.1M342.9 79.3h.1M337.7 81.2h.1\" stroke=\"#9fe6d4\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"338\" cy=\"74\" r=\"5\" fill=\"url(#u4pg-figReplicate-coat)\"/><circle cx=\"338\" cy=\"74\" r=\"3.2\" fill=\"url(#u4pg-figReplicate-core)\"/><path d=\"M358.2 97.3L355.2 98.4M358.4 94.3L355.5 92.9M360.7 92.2L359.6 89.2M363.7 92.4L365.1 89.5M365.8 94.7L368.8 93.6M365.6 97.7L368.5 99.1M363.3 99.8L364.4 102.8M360.3 99.6L358.9 102.5\" stroke=\"#2f8f82\" stroke-width=\"0.8\"/><path d=\"M355.2 98.4h.1M355.5 92.9h.1M359.6 89.2h.1M365.1 89.5h.1M368.8 93.6h.1M368.5 99.1h.1M364.4 102.8h.1M358.9 102.5h.1\" stroke=\"#9fe6d4\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><circle cx=\"362\" cy=\"96\" r=\"5\" fill=\"url(#u4pg-figReplicate-coat)\"/><circle cx=\"362\" cy=\"96\" r=\"3.2\" fill=\"url(#u4pg-figReplicate-core)\"/><line x1=\"57\" y1=\"53\" x2=\"80\" y2=\"36\" stroke=\"#0b1524\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\"0.7\"/><line x1=\"57\" y1=\"53\" x2=\"80\" y2=\"36\" stroke=\"#ffffff\" stroke-width=\"0.7\" stroke-linecap=\"round\"/><circle cx=\"57\" cy=\"53\" r=\"1.4\" fill=\"#ffffff\"/><line x1=\"22\" y1=\"98\" x2=\"16\" y2=\"116\" stroke=\"#0b1524\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\"0.7\"/><line x1=\"22\" y1=\"98\" x2=\"16\" y2=\"116\" stroke=\"#ffffff\" stroke-width=\"0.7\" stroke-linecap=\"round\"/><circle cx=\"22\" cy=\"98\" r=\"1.4\" fill=\"#ffffff\"/><line x1=\"156\" y1=\"99\" x2=\"176\" y2=\"113\" stroke=\"#0b1524\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\"0.7\"/><line x1=\"156\" y1=\"99\" x2=\"176\" y2=\"113\" stroke=\"#ffffff\" stroke-width=\"0.7\" stroke-linecap=\"round\"/><circle cx=\"156\" cy=\"99\" r=\"1.4\" fill=\"#ffffff\"/><line x1=\"391\" y1=\"104\" x2=\"372\" y2=\"116\" stroke=\"#0b1524\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\"0.7\"/><line x1=\"391\" y1=\"104\" x2=\"372\" y2=\"116\" stroke=\"#ffffff\" stroke-width=\"0.7\" stroke-linecap=\"round\"/><circle cx=\"391\" cy=\"104\" r=\"1.4\" fill=\"#ffffff\"/><text x=\"83\" y=\"37.5\" text-anchor=\"start\" fill=\"#ffffff\" stroke=\"#0b1524\" stroke-width=\"2.6\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"virus\">virus</text><text x=\"11\" y=\"126\" text-anchor=\"start\" fill=\"#ffffff\" stroke=\"#0b1524\" stroke-width=\"2.6\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"tế bào\">cell</text><text x=\"173\" y=\"123\" text-anchor=\"start\" fill=\"#ffffff\" stroke=\"#0b1524\" stroke-width=\"2.6\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"RNA\">RNA</text><text x=\"367\" y=\"126\" text-anchor=\"end\" fill=\"#ffffff\" stroke=\"#0b1524\" stroke-width=\"2.6\" stroke-linejoin=\"round\" paint-order=\"stroke\" data-vi=\"virus mới\">new viruses</text></g></svg>";

  // ---------- 4.3 ----------
  var figSpecies = svg("0 0 384 70",
    box(62, 30, 118, "two Indian elephants", "hai con voi Ấn Độ") + arrow(121, 30, 133, 30) +
    box(192, 30, 118, "an Indian elephant calf", "một voi con Ấn Độ") + arrow(251, 30, 263, 30) +
    box(322, 30, 118, "grows up, has calves too", "lớn lên, cũng sinh con") +
    t(192, 60, "offspring: same species", "con: cùng loài", { s: 9 }) +
    t(322, 60, "fertile", "hữu thụ", { s: 9, w: 1 }));

  var figLiger = svg("0 0 320 125",
    box(70, 20, 100, "male lion", "sư tử đực", "#f6dfae") + t(160, 24, "×", "×", { s: 14, w: 1 }) + box(250, 20, 100, "female tiger", "hổ cái", "#f6c48b") +
    "<path d=\"M70 30 V45 H250 V30 M160 45 V58\" fill=\"none\" " + INK + " stroke-width=\"0.8\"/>" +
    box(160, 68, 140, "liger: a healthy animal", "sư hổ: con vật khỏe mạnh", "#fbe3c6") + arrow(160, 78, 160, 96) +
    box(160, 106, 160, "infertile: no offspring", "bất thụ: không có con", "#f7d0d0") +
    "<path d=\"M246 98 l12 16 m0 -16 l-12 16\" stroke=\"#c0392b\" stroke-width=\"2\"/>");

  // ---------- 4.4 ----------
  var figAnimalKey = svg("0 0 400 168",
    box(200, 15, 110, "Does it have legs?", "Nó có chân không?") +
    br(200, 25, 110, 50, true) + br(200, 25, 310, 50, false) +
    box(110, 60, 160, "Does it have more than six legs?", "Nó có hơn sáu chân không?") +
    box(310, 60, 150, "Is its body made up of rings?", "Thân có gồm các đốt vòng không?") +
    br(110, 70, 45, 98, true) + br(110, 70, 165, 95, false) + name(45, 106, "crab", "cua") +
    br(310, 70, 265, 98, true) + br(310, 70, 360, 98, false) + name(265, 106, "earthworm", "giun đất") + name(360, 106, "slug", "sên") +
    box(165, 105, 120, "Does it have four wings?", "Nó có bốn cánh không?") +
    br(165, 115, 120, 143, true) + br(165, 115, 215, 143, false) +
    name(120, 151, "dragonfly", "chuồn chuồn") + name(215, 151, "housefly", "ruồi nhà"));

  var figFishKey = svg("0 0 340 168",
    box(200, 15, 120, "Does it have stripes?", "Nó có sọc không?") +
    br(200, 25, 130, 50, true) + br(200, 25, 300, 53, false) + name(300, 61, "horn shark", "cá mập sừng") +
    box(130, 60, 130, "Are the stripes vertical?", "Sọc có thẳng đứng không?") +
    br(130, 70, 80, 95, true) + br(130, 70, 225, 98, false) + name(225, 106, "zebra fish", "cá ngựa vằn") +
    box(80, 105, 130, "Do the fins have spines?", "Vây có gai không?") +
    br(80, 115, 35, 143, true) + br(80, 115, 125, 143, false) +
    name(35, 151, "dragon fish", "cá rồng") + name(125, 151, "clown fish", "cá hề"));

  // ---------- 4.5 ----------
  var figLearnerKey = svg("0 0 400 125",
    box(200, 15, 120, "Is the learner male?", "Bạn này có phải nam không?", "#ffffff") +
    br(200, 25, 110, 50, true) + br(200, 25, 290, 50, false) +
    box(110, 60, 150, "? (your own question)", "? (câu hỏi em tự viết)", "#ffffff") +
    box(290, 60, 150, "? (your own question)", "? (câu hỏi em tự viết)", "#ffffff") +
    br(110, 70, 60, 98, true) + br(110, 70, 160, 98, false) + br(290, 70, 240, 98, true) + br(290, 70, 340, 98, false) +
    name(60, 106, "Ben", "Ben") + name(160, 106, "Ari", "Ari") + name(240, 106, "Deidre", "Deidre") + name(340, 106, "Elsa", "Elsa"));

  // Each part: its heading, ONE 💡 key idea, then short points (one fact each); ==…== marks the words to remember.
  (window.GAME_PAGE = window.GAME_PAGE || []).push({
    book: "s7", unit: 4,
    sections: {
      // ======================= 4.1 Characteristics of living organisms =======================
      "4.1": {
        defs: {
          "organism": { en: "a living thing, such as a plant, an animal or a bacterium", vi: "một vật sống, như thực vật, động vật hay vi khuẩn" },
          "nutrition": { en: "taking in food (feeding); plants make their own food by photosynthesis", vi: "lấy thức ăn (ăn); thực vật tự tạo thức ăn bằng quang hợp" },
          "growth": { en: "getting bigger: young plants and animals grow into adults", vi: "lớn lên: cây non và con non lớn dần thành cá thể trưởng thành" },
          "movement": { en: "changing the shape or the position of the body", vi: "thay đổi hình dạng hoặc vị trí của cơ thể" },
          "sensitivity": { en: "noticing changes in the surroundings and responding to them, e.g. smelling food", vi: "nhận biết những thay đổi xung quanh và phản ứng lại, ví dụ ngửi thấy thức ăn" },
          "excretion": { en: "getting rid of waste substances made in the body, such as carbon dioxide", vi: "thải ra các chất thải do cơ thể tạo ra, như carbon dioxide" },
          "reproduction": { en: "producing young (offspring) of the same kind", vi: "tạo ra con (thế hệ con) cùng loại với mình" },
          "respiration": { en: "breaking down food inside cells to release energy", vi: "phân giải thức ăn bên trong tế bào để giải phóng năng lượng" }
        },
        blocks: [
          { h: { en: "Getting started", vi: "Khởi động" } },
          { key: { en: "A living thing can do things that a thing that has never been alive cannot.",
                   vi: "Vật sống làm được những việc mà một vật chưa từng sống không làm được." }, ideas: [0] },
          { pts: [
            { en: "In your classroom, find one living thing and one thing that has never been alive.",
              vi: "Trong lớp, hãy tìm một vật sống và một vật chưa từng sống." },
            { en: "With a partner, list what the living thing can do but the other cannot. Share your list with the class.",
              vi: "Cùng bạn, liệt kê những việc vật sống làm được mà vật kia không làm được. Chia sẻ với cả lớp." }
          ], ideas: [0] },

          { h: { en: "Living and non-living", vi: "Vật sống và vật không sống" } },
          { key: { en: "Every **organism** shows ==seven characteristics== that non-living things do not have.",
                   vi: "Mọi **sinh vật (organism)** đều có ==bảy đặc trưng== mà vật không sống không có." }, ideas: [1] },
          { pts: [
            { en: "To check that a person is alive, you can look for breathing or a heartbeat.",
              vi: "Để biết một người còn sống, em có thể xem họ có thở hay có nhịp tim không." },
            { en: "Plants do not breathe like us and have no heart – yet they are alive. So we need better tests.",
              vi: "Thực vật không thở như ta và không có tim – nhưng chúng vẫn sống. Vì vậy cần những dấu hiệu tốt hơn." }
          ], ideas: [0] },
          { pts: [
            { en: "A living thing is called an organism.",
              vi: "Một vật sống được gọi là sinh vật." },
            { en: "The seven: nutrition, growth, movement, sensitivity, excretion, reproduction and respiration.",
              vi: "Bảy đặc trưng: dinh dưỡng, sinh trưởng, vận động, cảm ứng, bài tiết, sinh sản và hô hấp." },
            { en: "The book shows all seven in one photo: a polar bear family next to a tree.",
              vi: "Sách minh hoạ cả bảy đặc trưng trong một bức ảnh: gia đình gấu Bắc Cực bên một cái cây." }
          ], ideas: [1] },
          { fig: { svg: figSeven, wide: true, photo: {"src": "img/s7/p4-polarbears.webp", "w": 900, "h": 573, "by": "Alaska Region U.S. Fish & Wildlife Service", "lic": "Public domain", "page": "https://commons.wikimedia.org/wiki/File:2007-01-24_Polar_Bear_Female_With_Cubs_Along_the_Beaufort_Sea.jpg", "labels": [{"en": "sensitivity", "vi": "cảm ứng", "at": [61, 32], "to": [80, 10]}, {"en": "reproduction: cubs", "vi": "sinh sản: gấu con", "at": [22, 45], "to": [22, 12]}, {"en": "growth", "vi": "sinh trưởng", "at": [76, 52], "to": [84, 88]}, {"en": "movement", "vi": "vận động", "at": [62, 72], "to": [45, 90]}]}, caption: { en: "Polar bears and a tree: the seven characteristics of living things", vi: "Gấu Bắc Cực và cái cây: bảy đặc trưng của sinh vật" } } },
          { pts: [
            { en: "**Nutrition**: taking in food. The tree makes its own food by photosynthesis; the bears ==eat meat==.",
              vi: "**Dinh dưỡng (nutrition)**: lấy thức ăn. Cái cây tự tạo thức ăn bằng quang hợp; gấu ==ăn thịt==." },
            { en: "**Growth**: all organisms grow. The cubs and the young tree get bigger over time.",
              vi: "**Sinh trưởng (growth)**: mọi sinh vật đều lớn lên. Gấu con và cây non to dần theo thời gian." }
          ], ideas: [2, 3] },
          { pts: [
            { en: "**Movement**: most organisms can ==change the shape and position of their bodies==, like the mother bear and her cubs.",
              vi: "**Vận động (movement)**: hầu hết sinh vật có thể ==thay đổi hình dạng và vị trí cơ thể==, như gấu mẹ và gấu con." },
            { en: "**Sensitivity**: organisms notice changes around them. A polar bear's nose senses the smell of meat.",
              vi: "**Cảm ứng (sensitivity)**: sinh vật nhận biết những thay đổi xung quanh. Mũi gấu Bắc Cực ngửi thấy mùi thịt." }
          ], ideas: [4, 5] },
          { pts: [
            { en: "**Excretion**: organisms ==get rid of waste==. Animals give out carbon dioxide when they breathe out.",
              vi: "**Bài tiết (excretion)**: sinh vật ==thải chất thải ra ngoài==. Động vật thải carbon dioxide khi thở ra." },
            { en: "**Reproduction**: organisms ==make more of their own kind== – the mother bear has had cubs.",
              vi: "**Sinh sản (reproduction)**: sinh vật ==tạo ra thêm cá thể cùng loại== – gấu mẹ đã sinh ra các gấu con." },
            { en: "**Respiration**: inside its cells, every organism ==breaks down some food to release energy==.",
              vi: "**Hô hấp (respiration)**: bên trong tế bào, mọi sinh vật ==phân giải một phần thức ăn để giải phóng năng lượng==." }
          ], ideas: [6, 7, 8] },
          { q: [
            { en: "Complete each sentence about the polar bears. Word bank (use a word once, more than once or not at all): carbon dioxide, chewing, feeding, growth, movement, oxygen, sight, smell, reproduce, respiration.",
              vi: "Hoàn thành mỗi câu về gấu Bắc Cực. Từ cho sẵn (mỗi từ dùng một lần, nhiều lần hoặc không dùng): carbon dioxide, chewing, feeding, growth, movement, oxygen, sight, smell, reproduce, respiration." },
            { en: "1. Another word for taking in nutrition is … 2. With their nose, polar bears can sense the … of meat. 3. Animals excrete … when they breathe out.",
              vi: "1. Một từ khác chỉ việc lấy dinh dưỡng là … 2. Bằng mũi, gấu Bắc Cực cảm nhận được … của thịt. 3. Động vật bài tiết … khi thở ra." },
            { en: "4. Living organisms … to make more of the same kind. 5. Young plants and animals getting bigger is called … 6. Breaking down food in cells to get energy is called … 7. Changing the shape and position of the body is called …",
              vi: "4. Sinh vật … để tạo thêm cá thể cùng loại. 5. Cây non và con non lớn lên gọi là … 6. Phân giải thức ăn trong tế bào để lấy năng lượng gọi là … 7. Thay đổi hình dạng và vị trí cơ thể gọi là …" }
          ] },

          { h: { en: "Is a car alive?", vi: "Ô tô có sống không?" } },
          { key: { en: "A car shares ==some features== with living things – compare it with the seven characteristics.",
                   vi: "Ô tô có ==một vài điểm== giống sinh vật – hãy so sánh nó với bảy đặc trưng." }, ideas: [9] },
          { pts: [
            { en: "A car uses fuel and oxygen.",
              vi: "Ô tô dùng nhiên liệu và oxygen." },
            { en: "In the engine, the fuel and oxygen give the energy that makes the car move.",
              vi: "Trong động cơ, nhiên liệu và oxygen cung cấp năng lượng làm xe chuyển động." },
            { en: "The engine makes waste gases, including carbon dioxide, which leave through the exhaust.",
              vi: "Động cơ tạo ra khí thải, trong đó có carbon dioxide, thoát ra qua ống xả." },
            { en: "Some cars have sensors: they detect when it gets dark and switch the lights on by themselves.",
              vi: "Một số xe có cảm biến: nhận ra khi trời tối và tự bật đèn." }
          ], ideas: [9] },
          { q: [
            { en: "In your group, list the ways a car is similar to living organisms.",
              vi: "Theo nhóm, liệt kê những điểm ô tô giống sinh vật." },
            { en: "Now list the ways a car is different from living organisms.",
              vi: "Bây giờ liệt kê những điểm ô tô khác sinh vật." }
          ] }
        ]
      },

      // ======================= 4.2 Viruses =======================
      "4.2": {
        defs: {
          "virus": { en: "a tiny particle, far smaller than a cell, that can only make copies of itself inside a living cell", vi: "hạt cực nhỏ, nhỏ hơn tế bào rất nhiều, chỉ tự nhân lên được khi ở bên trong một tế bào sống" },
          "electron microscope": { en: "a very powerful microscope that shows things as small as viruses; it makes its picture on a screen", vi: "kính hiển vi rất mạnh, thấy được những vật nhỏ như virus; nó tạo hình ảnh trên màn hình" },
          "protein": { en: "a kind of substance found in living things; a virus's outer coat is made of it", vi: "một loại chất có trong sinh vật; vỏ ngoài của virus được làm từ chất này" },
          "RNA": { en: "the threads inside a virus that carry the coded instructions for making more viruses", vi: "các sợi bên trong virus mang chỉ dẫn mã hoá để làm ra thêm virus" },
          "influenza": { en: "flu: an illness caused by influenza viruses, such as H3N2", vi: "bệnh cúm: bệnh do virus cúm gây ra, ví dụ H3N2" },
          "replication": { en: "how a virus makes copies of itself: it forces a cell to build many new viruses", vi: "cách virus tạo bản sao của chính nó: nó buộc tế bào làm ra nhiều virus mới" }
        },
        blocks: [
          { h: { en: "Getting started", vi: "Khởi động" } },
          { key: { en: "Respiration is one characteristic of living things – can you name the other six?",
                   vi: "Hô hấp là một đặc trưng của sinh vật – em có kể được sáu đặc trưng còn lại không?" }, ideas: [6] },
          { pts: [
            { en: "With a partner, list the other six characteristics, then explain what each word means.",
              vi: "Cùng bạn, liệt kê sáu đặc trưng còn lại, rồi giải thích nghĩa của từng từ." }
          ], ideas: [6] },

          { h: { en: "What is a virus?", vi: "Virus là gì?" } },
          { key: { en: "A **virus** is ==far smaller than a cell== – and it is not made of cells at all.",
                   vi: "**Virus (virus)** ==nhỏ hơn tế bào rất nhiều== – và hoàn toàn không được cấu tạo từ tế bào." }, ideas: [0, 2] },
          { pts: [
            { en: "A virus is much smaller than one of your own cells.",
              vi: "Một virus nhỏ hơn rất nhiều so với một tế bào của em." },
            { en: "The microscopes used in school cannot show viruses at all.",
              vi: "Kính hiển vi dùng ở trường hoàn toàn không thấy được virus." },
            { en: "To see a virus you need a special, very powerful microscope: an **electron microscope**.",
              vi: "Muốn thấy virus cần một loại kính đặc biệt, rất mạnh: **kính hiển vi điện tử (electron microscope)**." }
          ], ideas: [0, 1] },
          { pts: [
            { en: "The book shows a scientist in Jakarta, Indonesia, using one. The grey machine makes a picture on a screen in front of her.",
              vi: "Sách có ảnh một nhà khoa học ở Jakarta (Indonesia) đang dùng kính này. Khối máy màu xám tạo hình ảnh trên màn hình trước mặt cô." },
            { en: "In its photos, viruses look ==100 000 times bigger== than they really are – it is hard even to imagine how small they are.",
              vi: "Trong ảnh chụp bằng kính này, virus trông ==to gấp 100 000 lần== so với thật – khó mà hình dung chúng nhỏ đến mức nào." }
          ], ideas: [0, 1] },
          { fig: { svg: figSize, caption: { en: "A cell and a virus (the virus is drawn far too big)", vi: "Một tế bào và một virus (virus được vẽ to hơn thật rất nhiều)" } } },
          { pts: [
            { en: "A virus has ==no cell membrane and no cytoplasm==.",
              vi: "Virus ==không có màng tế bào và không có tế bào chất==." },
            { en: "Its outside is a coat made of **protein** (blue-green in the book's photo), with little pegs sticking out of it.",
              vi: "Bên ngoài là lớp vỏ làm bằng **protein (protein)** (màu xanh lam – lục trong ảnh), có những cái gai nhỏ nhô ra." },
            { en: "Inside the coat (orange in the photo) is **RNA**: little threads holding ==coded instructions for making more viruses==.",
              vi: "Bên trong vỏ (màu cam trong ảnh) là **RNA (RNA)**: những sợi nhỏ mang ==chỉ dẫn mã hoá để làm ra thêm virus==." }
          ], ideas: [2, 3, 4] },
          { fig: { svg: figVirus, photo: {"src": "img/s7/p4-virus.webp", "w": 480, "h": 448, "by": "NIAID", "lic": "CC BY 2.0", "page": "https://commons.wikimedia.org/wiki/File:Novel_Coronavirus_SARS-CoV-2_(50960620707)_(cropped).jpg", "labels": [{"en": "peg (spike)", "vi": "gai", "at": [83, 52], "to": [78, 90]}, {"en": "outer coat", "vi": "vỏ ngoài", "at": [29, 55], "to": [20, 90]}]}, caption: { en: "The structure of a virus", vi: "Cấu tạo của một virus" } } },

          { h: { en: "Making a model of a virus", vi: "Làm mô hình virus" } },
          { key: { en: "Build a model virus, using a different material for each of its three parts.",
                   vi: "Làm mô hình virus, mỗi bộ phận trong ba bộ phận dùng một vật liệu khác nhau." }, ideas: [5] },
          { pts: [
            { en: "You need: modelling clay, paper you can tear into small pieces, and push pins.",
              vi: "Cần: đất nặn, giấy xé được thành mẩu nhỏ, và đinh ghim." },
            { en: "Make an outer protein coat, some little RNA threads inside it, and some pegs on the outside of the coat.",
              vi: "Làm một lớp vỏ protein bên ngoài, vài sợi RNA nhỏ bên trong vỏ, và vài cái gai trên mặt ngoài vỏ." },
            { en: "You could photograph your model and stick the photo into your notebook.",
              vi: "Em có thể chụp ảnh mô hình rồi dán ảnh vào vở." }
          ], ideas: [5] },

          { h: { en: "How viruses replicate", vi: "Virus nhân lên như thế nào" } },
          { key: { en: "On its own a virus can do nothing: it must ==get inside a living cell== to copy itself.",
                   vi: "Đứng một mình virus không làm được gì: nó phải ==chui vào một tế bào sống== mới tự sao chép được." }, ideas: [6] },
          { pts: [
            { en: "Viruses do not respire, feed, excrete or grow.",
              vi: "Virus không hô hấp, không ăn, không bài tiết và không lớn lên." },
            { en: "They are not sensitive, and they cannot move.",
              vi: "Chúng không có cảm ứng và không thể di chuyển." }
          ], ideas: [6] },
          { pts: [
            { en: "H3N2 **influenza** viruses (brown in the book's photo) invade – get inside – cells of birds, humans and other mammals.",
              vi: "Virus **cúm (influenza)** H3N2 (màu nâu trong ảnh) xâm nhập – chui vào – tế bào của chim, người và các loài thú khác." },
            { en: "They get into your body through your nose when you breathe in.",
              vi: "Chúng vào cơ thể em qua mũi khi em hít vào." },
            { en: "The pegs on the coat help a virus ==stick to a cell== and then get inside it.",
              vi: "Các gai trên vỏ giúp virus ==bám vào tế bào== rồi chui vào bên trong." }
          ], ideas: [7] },
          { pts: [
            { en: "Inside the cell, each virus bursts open.",
              vi: "Vào trong tế bào, mỗi virus vỡ ra." },
            { en: "It forces the cell to copy the instructions on its RNA and build many new viruses. This is **replication**.",
              vi: "Nó buộc tế bào sao chép chỉ dẫn trên RNA của nó và làm ra nhiều virus mới. Đó là **sự nhân lên (replication)**." },
            { en: "This ==kills the cell==. The new viruses burst out of the dying cell, ready to infect more cells.",
              vi: "Việc này ==giết chết tế bào==. Virus mới thoát ra khỏi tế bào đang chết, sẵn sàng lây sang tế bào khác." },
            { en: "That is why an animal with infected cells feels ill.",
              vi: "Vì vậy con vật có tế bào bị nhiễm sẽ thấy ốm." }
          ], ideas: [8] },
          { fig: { svg: figReplicate, wide: true, photo: {"src": "img/s7/p4-flu.webp", "w": 800, "h": 610, "by": "NIAID", "lic": "CC BY 2.0", "licUrl": "https://creativecommons.org/licenses/by/2.0", "page": "https://commons.wikimedia.org/wiki/File:Influenza_A_Virus_(H3N2)_(52747106987).jpg", "labels": [{"en": "flu viruses (H3N2)", "vi": "virus cúm (H3N2)", "at": [43,42], "to": [24,10]},{"en": "coat with pegs", "vi": "vỏ có gai", "at": [85,48], "to": [80,88]}]}, caption: { en: "Replication: how a virus uses a cell to copy itself", vi: "Sự nhân lên: virus dùng tế bào để tự sao chép như thế nào" } } },
          { pts: [
            { en: "H3N2 causes a very unpleasant and dangerous flu. In 1968–1969 it killed about ==one million people==.",
              vi: "H3N2 gây ra một kiểu cúm rất khó chịu và nguy hiểm. Năm 1968–1969 nó làm chết khoảng ==một triệu người==." },
            { en: "Flu viruses are just one of thousands of kinds of virus that we know about.",
              vi: "Virus cúm chỉ là một trong hàng nghìn loại virus mà ta biết." },
            { en: "Each kind of virus ==infects its own particular kind of cell==. Some viruses infect plant cells.",
              vi: "Mỗi loại virus ==nhiễm vào một kiểu tế bào riêng==. Có loại virus nhiễm tế bào thực vật." }
          ], ideas: [9] },
          { pts: [
            { en: "In 2019 a new virus appeared: SARS-CoV-2. Scientists think it developed in a wild animal and then spread to humans.",
              vi: "Năm 2019 xuất hiện một virus mới: SARS-CoV-2. Các nhà khoa học cho rằng nó hình thành ở một loài thú hoang rồi lây sang người." },
            { en: "It is like the viruses that cause flu and colds. Its illness is Covid-19 ('coronavirus disease 2019'), which spread worldwide.",
              vi: "Nó giống các virus gây cúm và cảm lạnh. Bệnh do nó gây ra là Covid-19 (“bệnh do virus corona năm 2019”), đã lan khắp thế giới." },
            { en: "Many people who catch it are not ill at all or have mild symptoms; in some it causes dangerous illness, even death.",
              vi: "Nhiều người nhiễm mà không ốm hoặc chỉ có triệu chứng nhẹ; ở một số người nó gây bệnh nguy hiểm, thậm chí tử vong." },
            { en: "The red 'spike proteins' on its outside help it attach to cells and get in.",
              vi: "Các “gai protein” (spike proteins) màu đỏ bên ngoài giúp nó bám vào tế bào và chui vào trong." },
            { en: "Scientists will work for years on the best ways to prevent it, including vaccination, and on drugs to treat it.",
              vi: "Các nhà khoa học sẽ làm việc nhiều năm để tìm cách phòng bệnh tốt nhất, gồm tiêm vaccine, và thuốc để chữa bệnh." }
          ], ideas: [10] },

          { h: { en: "Are viruses alive?", vi: "Virus có sống không?" } },
          { key: { en: "Scientists ==do not agree== on whether viruses are living organisms.",
                   vi: "Các nhà khoa học ==chưa thống nhất== virus có phải là sinh vật sống hay không." }, ideas: [11] },
          { pts: [
            { en: "Some scientists count viruses as living organisms; others say they are not.",
              vi: "Một số nhà khoa học coi virus là sinh vật sống; số khác nói không phải." },
            { en: "In a group of three, decide what you think. List your reasons and be ready to share them.",
              vi: "Theo nhóm ba người, quyết định ý kiến của nhóm. Lập danh sách lí do và sẵn sàng chia sẻ." },
            { en: "By the end you should be able to describe a virus, explain how it replicates and give reasons for calling it living or non-living.",
              vi: "Cuối bài, em cần mô tả được virus, giải thích cách nó nhân lên và nêu lí do xếp nó là vật sống hay không sống." }
          ], ideas: [11] },
          { q: [
            { en: "Are viruses living organisms? Make a list of reasons for your decision, using the seven characteristics.",
              vi: "Virus có phải là sinh vật sống không? Lập danh sách lí do cho quyết định của em, dựa vào bảy đặc trưng." }
          ] }
        ]
      },

      // ======================= 4.3 What is a species? =======================
      "4.3": {
        defs: {
          "species": { en: "a group of organisms that can reproduce together to produce fertile offspring", vi: "một nhóm sinh vật có thể sinh sản với nhau và tạo ra con hữu thụ" },
          "identical": { en: "exactly the same in every way", vi: "giống nhau hoàn toàn về mọi mặt" },
          "variation": { en: "the small differences between individuals of the same species", vi: "những khác biệt nhỏ giữa các cá thể cùng loài" },
          "offspring": { en: "the young (children) that parents produce", vi: "con non (con cái) do bố mẹ sinh ra" },
          "fertile": { en: "able to produce offspring", vi: "có khả năng sinh ra con" },
          "infertile": { en: "not able to produce offspring", vi: "không có khả năng sinh ra con" },
          "specimen": { en: "a sample of an organism (or part of one) that you look at closely", vi: "một mẫu của sinh vật (hoặc một phần của nó) để quan sát kĩ" }
        },
        blocks: [
          { h: { en: "Getting started", vi: "Khởi động" } },
          { key: { en: "All living things belong to groups called **species**.",
                   vi: "Mọi sinh vật đều thuộc về những nhóm gọi là **loài (species)**." }, ideas: [0] },
          { pts: [
            { en: "Imagine two birds in your garden. They look quite alike, but not exactly the same.",
              vi: "Hãy tưởng tượng hai con chim trong vườn. Chúng trông khá giống nhau, nhưng không hoàn toàn như nhau." },
            { en: "With a partner, discuss: how could you decide if they are one species or two different species?",
              vi: "Cùng bạn thảo luận: làm sao quyết định chúng cùng một loài hay thuộc hai loài khác nhau?" }
          ], ideas: [0] },

          { h: { en: "Species", vi: "Loài" } },
          { key: { en: "Scientists sort organisms into different kinds: ==each kind is a species==.",
                   vi: "Các nhà khoa học xếp sinh vật thành nhiều loại: ==mỗi loại là một loài==." }, ideas: [0] },
          { pts: [
            { en: "The book shows two species of elephant: the Indian elephant and the African elephant.",
              vi: "Sách cho ảnh hai loài voi: voi Ấn Độ và voi châu Phi." },
            { en: "With a partner, list the similarities you can see between them.",
              vi: "Cùng bạn, liệt kê những điểm giống nhau nhìn thấy được giữa chúng." },
            { en: "Then list the differences you can see, e.g. the size of the ears and the shape of the back.",
              vi: "Rồi liệt kê những điểm khác nhau nhìn thấy được, ví dụ kích thước tai và hình dáng lưng." }
          ], ideas: [1] },

          { h: { en: "Species and reproduction", vi: "Loài và sự sinh sản" } },
          { key: { en: "A species is ==a group of organisms that can reproduce together to make fertile offspring==.",
                   vi: "Loài là ==một nhóm sinh vật có thể sinh sản với nhau để tạo ra con hữu thụ==." }, ideas: [8] },
          { pts: [
            { en: "All members of a species share the same features, but they are not all **identical**.",
              vi: "Mọi cá thể trong một loài có chung các đặc điểm, nhưng không phải đều **giống hệt nhau (identical)**." },
            { en: "Some Indian elephants have straighter tusks than others, and their pink skin markings are in different places.",
              vi: "Có con voi Ấn Độ có ngà thẳng hơn những con khác, và các đốm hồng trên da nằm ở những chỗ khác nhau." },
            { en: "These differences between individuals are called **variation**.",
              vi: "Những khác biệt như vậy giữa các cá thể gọi là **biến dị (variation)**." }
          ], ideas: [2] },
          { pts: [
            { en: "Variation can make it hard to tell whether two organisms belong to the same species.",
              vi: "Biến dị đôi khi làm khó quyết định hai sinh vật có cùng loài hay không." },
            { en: "To be sure, scientists find out whether they ==can reproduce with each other==.",
              vi: "Để chắc chắn, nhà khoa học tìm hiểu xem chúng ==có sinh sản được với nhau không==." }
          ], ideas: [3] },
          { pts: [
            { en: "Indian elephants reproduce only with other Indian elephants – never with African elephants.",
              vi: "Voi Ấn Độ chỉ sinh sản với voi Ấn Độ khác – không bao giờ với voi châu Phi." },
            { en: "Their **offspring** (young) belong to the same species as their parents.",
              vi: "**Con (offspring)** của chúng thuộc cùng loài với bố mẹ." },
            { en: "The offspring are **fertile**: they can grow up and have offspring of their own.",
              vi: "Con sinh ra **hữu thụ (fertile)**: chúng lớn lên và có thể sinh con của mình." }
          ], ideas: [4, 5] },
          { fig: { svg: figSpecies, wide: true, photo: {"src": "img/s7/p4-elephants.webp", "w": 900, "h": 681, "by": "Gozitano", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Elephant_mother_and_calf_-_chitwan.jpg", "labels": [{"en": "mother: Indian elephant", "vi": "voi mẹ: voi Ấn Độ", "at": [30, 33], "to": [30, 10]}, {"en": "calf: same species", "vi": "voi con: cùng loài", "at": [34, 66], "to": [18, 90]}]}, caption: { en: "Within one species: parents → offspring → fertile, so they can breed too", vi: "Trong một loài: bố mẹ → con → hữu thụ, nên con cũng sinh sản được" } } },
          { pts: [
            { en: "Organisms of different species ==usually cannot reproduce together==.",
              vi: "Sinh vật khác loài ==thường không sinh sản được với nhau==." },
            { en: "Very rarely they do – sometimes in a zoo, when animals of two species share the same enclosure.",
              vi: "Rất hiếm khi chúng sinh sản với nhau – đôi khi trong vườn thú, khi hai con vật khác loài ở chung một chuồng." }
          ], ideas: [6] },
          { pts: [
            { en: "A male lion and a female tiger may breed in a zoo – but only if they have no mate of their own species.",
              vi: "Sư tử đực và hổ cái có thể giao phối trong vườn thú – nhưng chỉ khi chúng không có bạn cùng loài." },
            { en: "Their young are called ligers. Ligers are healthy animals.",
              vi: "Con non của chúng gọi là sư hổ. Sư hổ là những con vật khỏe mạnh." },
            { en: "But ligers cannot have offspring: they are **infertile**.",
              vi: "Nhưng sư hổ không thể có con: chúng **bất thụ (infertile)**." }
          ], ideas: [7] },
          { fig: { svg: figLiger, photo: {"src": "img/s7/p4-liger.webp", "w": 800, "h": 943, "by": "Ali West", "lic": "CC BY 2.0", "page": "https://commons.wikimedia.org/wiki/File:Liger.jpg", "labels": [{"en": "liger: a healthy animal", "vi": "sư hổ: con vật khỏe mạnh", "at": [68, 35], "to": [40, 12]}, {"en": "faint tiger stripes", "vi": "sọc hổ mờ", "at": [25, 55], "to": [25, 85]}]}, caption: { en: "Lion × tiger → liger: healthy but infertile", vi: "Sư tử × hổ → sư hổ: khỏe mạnh nhưng bất thụ" } } },
          { pts: [
            { en: "So there are two tests: can they reproduce together, and ==are their offspring fertile==?",
              vi: "Vậy có hai điều kiện: chúng có sinh sản được với nhau không, và ==con của chúng có hữu thụ không==?" },
            { en: "Lions and tigers pass the first test but fail the second, because ligers are infertile.",
              vi: "Sư tử và hổ đạt điều kiện thứ nhất nhưng không đạt điều kiện thứ hai, vì sư hổ bất thụ." }
          ], ideas: [8] },
          { pts: [
            { en: "By the end you should be able to compare different species, say what a species is and explain how scientists decide.",
              vi: "Cuối bài, em cần so sánh được các loài khác nhau, nói được loài là gì và giải thích cách nhà khoa học quyết định." }
          ], ideas: [9] },
          { q: [
            { en: "Copy and complete with words from this list: bigger, different, identical, similar. Organisms of the same species usually look … to one another. They look … from organisms of other species.",
              vi: "Chép và điền từ trong danh sách: bigger, different, identical, similar. Sinh vật cùng loài thường trông … nhau. Chúng trông … so với sinh vật thuộc loài khác." },
            { en: "Lions and tigers can sometimes reproduce together. Explain why biologists still say they are two different species.",
              vi: "Sư tử và hổ đôi khi sinh sản được với nhau. Giải thích vì sao các nhà sinh học vẫn nói chúng thuộc hai loài khác nhau." }
          ] },

          { h: { en: "Comparing organisms belonging to different species", vi: "So sánh sinh vật thuộc các loài khác nhau" } },
          { key: { en: "Look very closely at **specimens** to find ==similarities and differences==.",
                   vi: "Quan sát thật kĩ các **mẫu vật (specimen)** để tìm ==điểm giống và điểm khác==." }, ideas: [10] },
          { pts: [
            { en: "A specimen is a sample of an organism. This task trains careful looking and describing.",
              vi: "Mẫu vật là một mẫu của sinh vật. Bài này luyện quan sát kĩ và mô tả." },
            { en: "You need: specimens of two similar species of organism.",
              vi: "Cần: mẫu vật của hai loài sinh vật giống nhau." },
            { en: "Safety: if you handle live organisms, ==wash your hands carefully afterwards==.",
              vi: "An toàn: nếu cầm sinh vật sống, ==phải rửa tay cẩn thận sau đó==." }
          ], ideas: [10] },
          { q: [
            { en: "Write down **five** similarities between the two species.",
              vi: "Ghi ra **năm** điểm giống nhau giữa hai loài." },
            { en: "Write down some differences between them – try to find at least **two**.",
              vi: "Ghi ra một số điểm khác nhau giữa chúng – cố tìm ít nhất **hai** điểm." },
            { en: "Suggest what a scientist would do to make sure these organisms really belong to two different species.",
              vi: "Thử đề xuất nhà khoa học sẽ làm gì để chắc chắn hai sinh vật này thật sự thuộc hai loài khác nhau." }
          ] }
        ]
      },

      // ======================= 4.4 Using keys =======================
      "4.4": {
        defs: {
          "key": { en: "a set of questions (or pairs of statements) about an organism; following the answers leads you to its name", vi: "một chuỗi câu hỏi (hoặc cặp nhận định) về sinh vật; đi theo câu trả lời sẽ tới tên của nó" },
          "dichotomous": { en: "branching into two: in a dichotomous key every question has just two answers", vi: "chia làm hai nhánh: trong khóa lưỡng phân mỗi câu hỏi chỉ có hai câu trả lời" }
        },
        blocks: [
          { h: { en: "Getting started", vi: "Khởi động" } },
          { key: { en: "You find an insect you have never seen before. How could you find out its name?",
                   vi: "Em tìm thấy một con côn trùng chưa từng thấy. Làm sao để biết tên nó?" }, ideas: [0] },
          { pts: [
            { en: "With a partner, think of at least three ways to find out. Which way do you think is best?",
              vi: "Cùng bạn, nghĩ ít nhất ba cách để tìm ra. Theo em, cách nào tốt nhất?" }
          ], ideas: [0] },

          { h: { en: "Identifying organisms", vi: "Nhận biết sinh vật" } },
          { key: { en: "Biologists name organisms with a **key**: ==a set of questions that leads you to the name==.",
                   vi: "Nhà sinh học gọi tên sinh vật bằng **khóa phân loại (key)**: ==chuỗi câu hỏi dẫn em tới tên của nó==." }, ideas: [1] },
          { pts: [
            { en: "A good first step is to look for a picture with a name in a reference book or on the internet.",
              vi: "Bước đầu tốt là tìm hình kèm tên trong sách tham khảo hoặc trên internet." },
            { en: "But that does not always work.",
              vi: "Nhưng cách đó không phải lúc nào cũng thành công." }
          ], ideas: [0] },
          { pts: [
            { en: "In a key, the answer to each question takes you on to another question.",
              vi: "Trong khóa, câu trả lời cho mỗi câu hỏi đưa em tới một câu hỏi khác." },
            { en: "Work through the questions until you reach the organism's name.",
              vi: "Làm lần lượt qua các câu hỏi cho đến khi tới tên của sinh vật." }
          ], ideas: [1] },
          { pts: [
            { en: "The key below is a **dichotomous** key. ==Dichotomous means 'branching into two'==.",
              vi: "Khóa dưới đây là khóa **lưỡng phân (dichotomous)**. ==Lưỡng phân nghĩa là “chia làm hai nhánh”==." },
            { en: "Each question has only two answers, so the path splits in two at every step.",
              vi: "Mỗi câu hỏi chỉ có hai câu trả lời, nên ở mỗi bước đường đi tách làm hai." },
            { en: "When you use it, imagine you have the whole animal to look at, not just a picture.",
              vi: "Khi dùng khóa, hãy hình dung em có cả con vật thật để quan sát, không chỉ có tấm hình." }
          ], ideas: [2] },
          { pts: [
            { en: "This key identifies five animals: a crab, an earthworm, a dragonfly, a slug and a housefly.",
              vi: "Khóa này nhận biết năm con vật: cua, giun đất, chuồn chuồn, sên và ruồi nhà." },
            { en: "The first question is: does it have legs?",
              vi: "Câu hỏi đầu tiên là: nó có chân không?" }
          ], ideas: [3] },
          { fig: { svg: figAnimalKey, wide: true, photo: {"src": "img/s7/p4-dragonfly.webp", "w": 800, "h": 550, "by": "Quartl", "lic": "CC BY-SA 3.0", "licUrl": "https://creativecommons.org/licenses/by-sa/3.0", "page": "https://commons.wikimedia.org/wiki/File:Libellula_quadrimaculata_qtl2.jpg", "labels": [{"en": "dragonfly", "vi": "chuồn chuồn", "at": [58,60], "to": [80,84]},{"en": "four wings", "vi": "bốn cánh", "at": [70,24], "to": [24,14]}]}, caption: { en: "A dichotomous key drawn as a diagram", vi: "Khóa lưỡng phân vẽ dạng sơ đồ" } } },
          { pts: [
            { en: "To use the key: 1. Choose the one organism you want to identify.",
              vi: "Cách dùng khóa: 1. Chọn một sinh vật em muốn nhận biết." },
            { en: "2. Start at the top and answer the first question: yes or no?",
              vi: "2. Bắt đầu ở đầu khóa, trả lời câu hỏi thứ nhất: có hay không?" },
            { en: "3. Follow the line to the next question. ==Keep going until you reach a name==.",
              vi: "3. Đi theo đường nối tới câu hỏi tiếp theo. ==Cứ tiếp tục cho đến khi tới một cái tên==." }
          ], ideas: [4] },
          { pts: [
            { en: "The same key can also be written in a different way.",
              vi: "Cùng khóa đó cũng có thể viết theo một cách khác." },
            { en: "Instead of a question, each step is ==a pair of statements to choose from==.",
              vi: "Thay cho câu hỏi, mỗi bước là ==một cặp nhận định để chọn một==." },
            { en: "Instead of arrows, a number tells you which pair to go to next.",
              vi: "Thay cho mũi tên, một con số cho biết đi tới cặp nhận định nào tiếp theo." }
          ], ideas: [5] },
          { pts: [
            { en: "1a It has legs → go to 2.   1b It has no legs → go to 3.",
              vi: "1a Có chân → đi tới 2.   1b Không có chân → đi tới 3." },
            { en: "2a It has exactly six legs → go to 4.   2b It has more than six legs → crab.",
              vi: "2a Có đúng sáu chân → đi tới 4.   2b Có hơn sáu chân → cua." },
            { en: "3a Its body is made of rings → earthworm.   3b Its body is not made of rings → slug.",
              vi: "3a Thân gồm các đốt vòng → giun đất.   3b Thân không gồm các đốt vòng → sên." },
            { en: "4a It has four wings → dragonfly.   4b It has two wings → housefly.",
              vi: "4a Có bốn cánh → chuồn chuồn.   4b Có hai cánh → ruồi nhà." },
            { en: "Try it for the dragonfly: you pass through steps ==1a, 2a, 4a==.",
              vi: "Thử với chuồn chuồn: em đi qua các bước ==1a, 2a, 4a==." }
          ], ideas: [6] },
          { q: [
            { en: "Using the statement key, which steps would you go through to identify the earthworm?",
              vi: "Dùng khóa kiểu cặp nhận định, em đi qua những bước nào để nhận biết giun đất?" },
            { en: "Explain why this key is called a dichotomous key.",
              vi: "Giải thích vì sao khóa này được gọi là khóa lưỡng phân." }
          ] },

          { h: { en: "Using a key to identify species of fish", vi: "Dùng khóa để nhận biết các loài cá" } },
          { key: { en: "Use a diagram key to name four species of fish, ==one fish at a time==.",
                   vi: "Dùng khóa sơ đồ để gọi tên bốn loài cá, ==mỗi lần một con==." }, ideas: [7] },
          { pts: [
            { en: "The book's photos: A – a pinkish fish with dark spots; B – a stripy fish with long, spiny fins.",
              vi: "Ảnh trong sách: A – cá màu hồng có chấm đen; B – cá có sọc với vây dài nhiều gai." },
            { en: "C – a slim fish with stripes running along its body; D – an orange fish with white bands around it.",
              vi: "C – cá thon có sọc chạy dọc thân; D – cá màu cam có các vạch trắng quấn quanh thân." },
            { en: "Take one fish at a time, starting with fish A. Begin at the top of the key and work down to a name.",
              vi: "Xét từng con một, bắt đầu với cá A. Bắt đầu từ đầu khóa và đi xuống cho tới một cái tên." },
            { en: "Then do the same for fish B, and so on.",
              vi: "Rồi làm tương tự với cá B, và tiếp tục như vậy." }
          ], ideas: [7] },
          { fig: { svg: figFishKey, wide: true, caption: { en: "A key to four species of fish", vi: "Khóa nhận biết bốn loài cá" } } },
          { pts: [
            { en: "The same fish key can be written as pairs of statements. It starts like this:",
              vi: "Khóa cá này cũng viết được theo kiểu cặp nhận định. Nó bắt đầu như sau:" },
            { en: "1a The fish has stripes → go to 2.   1b The fish has no stripes → horn shark.",
              vi: "1a Cá có sọc → đi tới 2.   1b Cá không có sọc → cá mập sừng." },
            { en: "Which style do you find easier to use, and why?",
              vi: "Em thấy kiểu khóa nào dễ dùng hơn, và vì sao?" }
          ], ideas: [8] },
          { q: [
            { en: "Use the key to identify each of the four fish, A, B, C and D.",
              vi: "Dùng khóa để nhận biết từng con cá A, B, C và D." },
            { en: "Write out the whole fish key in the style that uses pairs of statements.",
              vi: "Viết lại toàn bộ khóa cá theo kiểu cặp nhận định." },
            { en: "Which style of key do you find easier to use? Why do you think it is easier?",
              vi: "Em thấy kiểu khóa nào dễ dùng hơn? Vì sao em nghĩ nó dễ hơn?" }
          ] },

          { h: { en: "Check your progress: using a key to classify", vi: "Kiểm tra tiến độ: dùng khóa để phân loại" } },
          { key: { en: "A key can also sort animals ==into groups==, such as classes, not just give their names.",
                   vi: "Khóa còn dùng để xếp động vật ==vào các nhóm==, như các lớp, không chỉ để gọi tên." }, ideas: [9] },
          { pts: [
            { en: "1a has three pairs of legs → class insects.   1b has more than three pairs of legs → go to 2.",
              vi: "1a có ba đôi chân → lớp côn trùng.   1b có hơn ba đôi chân → đi tới 2." },
            { en: "2a body has many segments (rings), a pair of legs on each → class myriapods.   2b not → go to 3.",
              vi: "2a thân nhiều đốt (vòng), mỗi đốt một đôi chân → lớp nhiều chân.   2b không → đi tới 3." },
            { en: "3a has eight legs → class arachnids.   3b has more than eight legs → class crustacea.",
              vi: "3a có tám chân → lớp hình nhện.   3b có hơn tám chân → lớp giáp xác." }
          ], ideas: [9] },
          { q: [
            { en: "The book shows five animals: a spider, a fly, a damselfly, a centipede and a woodlouse. Use the key to put each one into its class.",
              vi: "Sách cho năm con vật: nhện, ruồi, chuồn chuồn kim, rết và mọt ẩm (woodlouse). Dùng khóa để xếp mỗi con vào đúng lớp." }
          ] }
        ]
      },

      // ======================= 4.5 Constructing keys =======================
      "4.5": {
        defs: {
          "dichotomous key": { en: "a key in which every question (or pair of statements) splits the organisms into two groups", vi: "khóa trong đó mỗi câu hỏi (hoặc cặp nhận định) chia các sinh vật làm hai nhóm" },
          "peer assessment": { en: "checking and marking a classmate's work, so that you both learn how to do better", vi: "bạn cùng lớp kiểm tra và chấm bài của nhau, để cả hai biết cách làm tốt hơn" },
          "feedback": { en: "comments from someone who tried your work, telling you what worked and what to improve", vi: "nhận xét của người đã dùng thử sản phẩm của em: chỗ nào tốt, chỗ nào cần sửa" },
          "classify": { en: "to sort organisms into groups, such as species", vi: "xếp sinh vật vào các nhóm, ví dụ các loài" },
          "habitat": { en: "the place where an organism lives", vi: "nơi một sinh vật sống" },
          "extinct": { en: "gone for ever: no member of the species is left alive anywhere", vi: "mất đi vĩnh viễn: không còn cá thể nào của loài còn sống ở bất kì đâu" }
        },
        blocks: [
          { h: { en: "Getting started", vi: "Khởi động" } },
          { key: { en: "A good key question gives ==everyone the same answer==.",
                   vi: "Câu hỏi tốt trong khóa cho ==mọi người cùng một câu trả lời==." }, ideas: [0] },
          { pts: [
            { en: "Here are four questions that could be part of a **dichotomous key** to identify plants:",
              vi: "Đây là bốn câu hỏi có thể dùng trong một **khóa lưỡng phân (dichotomous key)** để nhận biết thực vật:" },
            { en: "Is the plant tall?   Do its flowers have five or more petals?",
              vi: "Cây có cao không?   Hoa có từ năm cánh trở lên không?" },
            { en: "Does the plant have dark green leaves?   Are the leaves darker on the upper surface than on the lower surface?",
              vi: "Cây có lá xanh đậm không?   Mặt trên lá có sẫm màu hơn mặt dưới không?" }
          ], ideas: [0] },
          { q: [
            { en: "With a partner, decide which **two** of these questions would not be good to use in a key. Explain your answer.",
              vi: "Cùng bạn, quyết định **hai** câu hỏi nào không tốt để dùng trong khóa. Giải thích." }
          ] },

          { h: { en: "Constructing a key", vi: "Xây dựng một khóa" } },
          { key: { en: "To build a key, ==keep splitting a group into two== until each organism stands alone.",
                   vi: "Để xây dựng khóa, ==cứ chia đôi từng nhóm== cho đến khi mỗi sinh vật đứng riêng." }, ideas: [1, 2, 3, 4] },
          { pts: [
            { en: "The book shows photos of four learners: Deidre, Ben, Ari and Elsa.",
              vi: "Sách có ảnh bốn bạn: Deidre, Ben, Ari và Elsa." },
            { en: "Imagine you are making a key so that someone else can identify each of them.",
              vi: "Hãy tưởng tượng em làm một khóa để người khác nhận ra từng bạn." }
          ], ideas: [1] },
          { pts: [
            { en: "Step 1: find a way to split all the learners into two groups, e.g. male and female.",
              vi: "Bước 1: tìm cách chia tất cả các bạn thành hai nhóm, ví dụ nam và nữ." },
            { en: "So the first question could be: 'Is the learner female?'",
              vi: "Vậy câu hỏi đầu tiên có thể là: “Bạn này có phải nữ không?”" }
          ], ideas: [2] },
          { pts: [
            { en: "Step 2: look at just one of the groups – the girls, say – and find a way to split it in two, e.g. by hair colour.",
              vi: "Bước 2: chỉ nhìn một nhóm – ví dụ các bạn nữ – và tìm cách chia nhóm này làm hai, ví dụ theo màu tóc." }
          ], ideas: [3] },
          { pts: [
            { en: "Step 3: ==repeat Step 2== until you have a way to identify every learner in turn.",
              vi: "Bước 3: ==lặp lại bước 2== cho đến khi nhận biết được lần lượt từng bạn." },
            { en: "Then use your ideas in the next activity.",
              vi: "Sau đó dùng các ý này cho hoạt động tiếp theo." }
          ], ideas: [4] },

          { h: { en: "Making keys to identify four learners", vi: "Làm khóa để nhận biết bốn bạn học sinh" } },
          { key: { en: "Finish a diagram key, then ==rewrite it as pairs of statements==.",
                   vi: "Hoàn thành một khóa sơ đồ, rồi ==viết lại nó bằng các cặp nhận định==." }, ideas: [5] },
          { fig: { svg: figLearnerKey, wide: true, caption: { en: "Copy and complete: write the two missing questions", vi: "Chép và hoàn thành: viết hai câu hỏi còn trống" } } },
          { pts: [
            { en: "The key starts 'Is the learner male?'. Yes leads to Ben and Ari; No leads to Deidre and Elsa.",
              vi: "Khóa bắt đầu bằng “Bạn này có phải nam không?”. Có dẫn tới Ben và Ari; Không dẫn tới Deidre và Elsa." },
            { en: "Write your own question in each empty box.",
              vi: "Tự viết câu hỏi vào mỗi ô trống." },
            { en: "Then write the key in the other style, with pairs of statements 1a and 1b, 2a and 2b, and so on.",
              vi: "Sau đó viết khóa theo kiểu kia, với các cặp nhận định 1a và 1b, 2a và 2b, và cứ thế." },
            { en: "Use the same pairs of features as before – or challenge yourself with different ones.",
              vi: "Dùng lại các cặp đặc điểm như trước – hoặc thử thách bản thân bằng những cặp khác." }
          ], ideas: [5] },

          { h: { en: "Peer assessment", vi: "Đánh giá đồng đẳng" } },
          { key: { en: "In **peer assessment** you mark a partner's key – and ==both learn how to do better==.",
                   vi: "Trong **đánh giá đồng đẳng (peer assessment)** em chấm khóa của bạn – và ==cả hai học cách làm tốt hơn==." }, ideas: [6] },
          { pts: [
            { en: "Swap keys. For each statement below give 2 marks (really well), 1 mark (quite well) or 0 (very badly or not at all).",
              vi: "Đổi khóa cho nhau. Với mỗi tiêu chí dưới đây chấm 2 điểm (rất tốt), 1 điểm (khá tốt) hoặc 0 (rất kém hoặc không làm)." },
            { en: "The key is made of pairs of statements to choose from.",
              vi: "Khóa gồm các cặp nhận định để chọn." },
            { en: "It is ==easy to choose== between the two statements every time.",
              vi: "Mỗi lần đều ==dễ chọn== giữa hai nhận định." },
            { en: "There are ==no more than three pairs== of statements.",
              vi: "Có ==không quá ba cặp== nhận định." },
            { en: "The key works: someone can use it to identify all four learners.",
              vi: "Khóa dùng được: người khác nhận ra được cả bốn bạn." },
            { en: "Look at the marks together: what could each of you do better next time?",
              vi: "Cùng xem lại điểm: lần sau mỗi người có thể làm tốt hơn ở chỗ nào?" }
          ], ideas: [6] },

          { h: { en: "Writing a key to identify species of cat", vi: "Viết khóa để nhận biết các loài mèo" } },
          { key: { en: "Write your own key, test it on a partner, then use their **feedback** to improve it.",
                   vi: "Tự viết khóa, cho bạn dùng thử, rồi dựa vào **góp ý (feedback)** của bạn để sửa khóa." }, ideas: [7, 8] },
          { pts: [
            { en: "The book shows four species of cat: Pallas's cat, the leopard, the lynx and the tiger.",
              vi: "Sách cho ảnh bốn loài mèo: mèo Pallas, báo hoa mai, linh miêu và hổ." },
            { en: "Write a key that someone could use to identify them. Either style of key is fine.",
              vi: "Viết một khóa giúp người khác nhận biết chúng. Kiểu khóa nào cũng được." }
          ], ideas: [7] },
          { pts: [
            { en: "Swap keys with a partner and ask them to try yours out. ==Does it work?==",
              vi: "Đổi khóa với bạn và nhờ bạn dùng thử khóa của em. ==Nó có dùng được không?==" },
            { en: "Ask for ideas to improve it, then change your key so it works better.",
              vi: "Xin bạn gợi ý cách cải thiện, rồi sửa khóa cho dùng tốt hơn." },
            { en: "By the end you should be able to write your own key and improve it using a user's feedback.",
              vi: "Cuối bài, em cần tự viết được khóa và cải thiện nó nhờ góp ý của người dùng." }
          ], ideas: [8] },
          { q: [
            { en: "What problems did you have when writing your key? How did you solve them?",
              vi: "Em gặp khó khăn gì khi viết khóa? Em đã giải quyết thế nào?" }
          ] },

          { h: { en: "Project: Consequences of classifying organisms", vi: "Dự án: Hệ quả của việc phân loại sinh vật" } },
          { key: { en: "How we **classify** organisms can decide ==whether they are protected==.",
                   vi: "Cách ta **phân loại (classify)** sinh vật có thể quyết định ==chúng có được bảo vệ hay không==." }, ideas: [9] },
          { pts: [
            { en: "Biologists sometimes disagree on whether two kinds of organism are one species or two.",
              vi: "Các nhà sinh học đôi khi không đồng ý hai loại sinh vật là một loài hay hai loài." },
            { en: "This can lead to arguments about saving a kind of organism, or protecting its **habitat**.",
              vi: "Điều đó có thể gây tranh cãi về việc có cứu một loại sinh vật, hay bảo vệ **môi trường sống (habitat)** của nó không." },
            { en: "In a group, think about how these decisions affect survival, and make a short play showing different viewpoints.",
              vi: "Theo nhóm, suy nghĩ các quyết định ấy ảnh hưởng thế nào tới sự sống còn, rồi dựng một vở kịch ngắn thể hiện các quan điểm khác nhau." }
          ], ideas: [9] },
          { pts: [
            { en: "Imagine a small rainforest. Farmers want to plant coffee trees; traders want a factory to process and pack the beans.",
              vi: "Hãy tưởng tượng một khu rừng mưa nhỏ. Nông dân muốn trồng cà phê; người buôn muốn xây nhà máy chế biến và đóng gói hạt." },
            { en: "Some biologists count 200 bird species there. If the forest is cut down, some may become **extinct**.",
              vi: "Một số nhà sinh học đếm được 200 loài chim ở đó. Nếu chặt rừng, một số loài có thể bị **tuyệt chủng (extinct)**." },
            { en: "Other biologists say 100 of these 'species' are ==not separate species at all==.",
              vi: "Các nhà sinh học khác nói 100 “loài” trong số đó ==hoàn toàn không phải là loài riêng==." }
          ], ideas: [10] },
          { pts: [
            { en: "Biologist 1: 'There are at least 200 different bird species here.'",
              vi: "Nhà sinh học 1: “Ở đây chắc chắn có ít nhất 200 loài chim khác nhau.”" },
            { en: "Biologist 2: 'Many of your species are not real species – but there are surely at least 100.'",
              vi: "Nhà sinh học 2: “Nhiều ‘loài’ của anh không phải loài thật – nhưng chắc chắn có ít nhất 100 loài.”" },
            { en: "Trader: 'A coffee packing factory here would give jobs to many people.' Farmer: 'Coffee here would earn me a lot of money.'",
              vi: "Người buôn: “Nhà máy đóng gói cà phê ở đây sẽ tạo việc làm cho nhiều người.” Nông dân: “Trồng cà phê ở đây tôi sẽ kiếm được nhiều tiền.”" },
            { en: "You could add other people, e.g. children who play in the forest, or someone from an international conservation group.",
              vi: "Có thể thêm nhân vật khác, như trẻ em hay chơi trong rừng, hoặc người của một tổ chức bảo tồn quốc tế." }
          ], ideas: [11] }
        ]
      }
    }
  });
})();

// 🔭 Going further — "Did you know?" cards (one per point of each section's `extend`; BOOKPAGE_GUIDE.md)
(function (pg) {
  const s = pg.sections;
  s["4.1"].extend = [
    { src: 0, icon: "🧠", tag: { en: "Memory trick", vi: "Mẹo ghi nhớ" },
      q: { en: "Is there a trick to remember all seven characteristics?", vi: "Có mẹo nào nhớ đủ bảy đặc trưng không?" },
      a: { en: "Yes: ==MRS GREN== – Movement, Respiration, Sensitivity, Growth, Reproduction, Excretion, Nutrition.",
           vi: "Có: MRS GREN – Movement (vận động), Respiration (hô hấp), Sensitivity (cảm ứng), Growth (sinh trưởng), Reproduction (sinh sản), Excretion (bài tiết), Nutrition (dinh dưỡng)." } },
    { src: 1, icon: "🚗", tag: { en: "Think", vi: "Suy nghĩ" },
      q: { en: "So, is a car alive?", vi: "Vậy ô tô có sống không?" },
      a: { en: "No. It uses fuel and oxygen, gives off CO₂, moves and may have sensors – but it ==cannot grow or reproduce by itself==.",
           vi: "Không. Nó dùng nhiên liệu và oxygen, thải CO₂, chuyển động và có thể có cảm biến – nhưng nó không tự lớn lên hay tự sinh sản được." } },
    { src: 2, icon: "🌿", tag: { en: "Plants", vi: "Thực vật" },
      q: { en: "Can plants move?", vi: "Thực vật có cử động được không?" },
      a: { en: "Yes, slowly: shoots turn towards the light and flowers open and close. The sensitive plant (mimosa) ==folds its leaves when touched== – that is sensitivity.",
           vi: "Có, nhưng chậm: chồi hướng về phía ánh sáng, hoa nở rồi khép. Cây xấu hổ (mimosa) cụp lá ngay khi bị chạm – đó là cảm ứng." } },
    { src: 3, icon: "🌰", tag: { en: "Plants", vi: "Thực vật" },
      q: { en: "Is a dry seed in a packet alive?", vi: "Hạt khô trong gói có sống không?" },
      a: { en: "Yes! It respires very slowly and only germinates when it gets water and warmth. Organisms ==do not always clearly show all seven== characteristics.",
           vi: "Có! Nó hô hấp rất chậm và chỉ nảy mầm khi có nước và hơi ấm. Không phải lúc nào sinh vật cũng thể hiện rõ cả bảy đặc trưng." } },
    { src: 4, icon: "🌙", tag: { en: "Plants", vi: "Thực vật" },
      q: { en: "Do plants respire at night?", vi: "Ban đêm cây có hô hấp không?" },
      a: { en: "Plants respire ==all day and all night==. They excrete too, giving out oxygen, carbon dioxide and water vapour through their leaves.",
           vi: "Cây hô hấp cả ngày lẫn đêm. Cây cũng bài tiết, thải oxygen, carbon dioxide và hơi nước qua lá." } },
    { src: 5, icon: "🐸", tag: { en: "Adaptation", vi: "Thích nghi" },
      q: { en: "Why does a frog have long back legs?", vi: "Vì sao ếch có chân sau dài?" },
      a: { en: "Every organism is ==adapted to where it lives==: strong back legs let a frog jump. Fins and webbed feet help swimmers, thick fur keeps out cold, spines protect, hollow bones make birds light.",
           vi: "Mỗi sinh vật đều thích nghi với nơi nó sống: chân sau khỏe giúp ếch nhảy. Vây và chân màng giúp bơi, lông dày giữ ấm, gai để tự vệ, xương rỗng giúp chim nhẹ." } }
  ];
  s["4.2"].extend = [
    { src: 0, icon: "📏", tag: { en: "Size", vi: "Kích thước" },
      q: { en: "How much smaller than a cell is a flu virus?", vi: "Virus cúm nhỏ hơn tế bào bao nhiêu?" },
      a: { en: "A flu virus is about 0.0001 mm (100 nanometres) across; a cheek cell is about 0.06 mm – ==about 600 times wider==.",
           vi: "Virus cúm rộng khoảng 0,0001 mm (100 nanomet); tế bào má rộng khoảng 0,06 mm – rộng gấp khoảng 600 lần." } },
    { src: 1, icon: "💊", tag: { en: "Health", vi: "Sức khoẻ" },
      q: { en: "Do antibiotics cure flu?", vi: "Kháng sinh có chữa được cúm không?" },
      a: { en: "No. Antibiotics kill bacteria, ==not viruses==, so they do not cure flu or a cold caused by a virus.",
           vi: "Không. Kháng sinh diệt vi khuẩn, không diệt virus, nên không chữa được cúm hay cảm lạnh do virus gây ra." } },
    { src: 2, icon: "💉", tag: { en: "Health", vi: "Sức khoẻ" },
      q: { en: "How does a vaccine protect you?", vi: "Vaccine bảo vệ em như thế nào?" },
      a: { en: "It helps your body ==recognise a kind of virus before you are infected==. Vietnam's Expanded Programme on Immunisation vaccinates children against measles, polio, hepatitis B and more.",
           vi: "Nó giúp cơ thể nhận ra một loại virus trước khi bị nhiễm. Chương trình Tiêm chủng mở rộng của Việt Nam tiêm cho trẻ vaccine phòng sởi, bại liệt, viêm gan B…" } },
    { src: 3, icon: "🦟", tag: { en: "Vietnam", vi: "Việt Nam" },
      q: { en: "Which virus do mosquitoes spread in Vietnam?", vi: "Ở Việt Nam muỗi truyền virus nào?" },
      a: { en: "The dengue virus, which causes dengue fever. ==Aedes mosquitoes== carry it from one person to another.",
           vi: "Virus Dengue gây bệnh sốt xuất huyết. Muỗi vằn (Aedes) mang virus từ người này sang người khác." } }
  ];
  s["4.3"].extend = [
    { src: 0, icon: "🦁", tag: { en: "Hint", vi: "Gợi ý" },
      q: { en: "If lions and tigers can breed, why are they two species?", vi: "Sư tử và hổ giao phối được, sao vẫn là hai loài?" },
      a: { en: "Ligers are infertile, so lions and tigers ==cannot produce fertile offspring== – by the definition, they are two species.",
           vi: "Sư hổ bất thụ, nên sư tử và hổ không tạo ra được con hữu thụ – theo định nghĩa, chúng là hai loài." } },
    { src: 1, icon: "🐴", tag: { en: "Animals", vi: "Động vật" },
      q: { en: "What is a mule?", vi: "Con la là gì?" },
      a: { en: "The young of a male donkey and a female horse: strong and good at pulling heavy loads, but ==almost always infertile== – more proof that horses and donkeys are two species.",
           vi: "Con của lừa đực và ngựa cái: khỏe, kéo hàng nặng giỏi, nhưng gần như luôn bất thụ – thêm bằng chứng ngựa và lừa là hai loài." } },
    { src: 2, icon: "🐕", tag: { en: "Variation", vi: "Biến dị" },
      q: { en: "Are a Chihuahua and a Tibetan Mastiff one species?", vi: "Chó Chihuahua và chó ngao Tây Tạng có cùng loài không?" },
      a: { en: "Yes! All dog breeds breed together and their puppies are fertile, so they are ==one species==. Their different shapes are just variation.",
           vi: "Có! Mọi giống chó đều giao phối được với nhau và chó con hữu thụ, nên chúng là một loài. Hình dáng khác nhau chỉ là biến dị." } },
    { src: 3, icon: "🦌", tag: { en: "Vietnam", vi: "Việt Nam" },
      q: { en: "Are big new animals still being discovered?", vi: "Người ta còn phát hiện thú lớn mới không?" },
      a: { en: "Yes: the saola was found in Vu Quang (Ha Tinh) in 1992 – a large mammal ==new to science==. Many species in Vietnam are still not fully known.",
           vi: "Có: sao la được phát hiện ở Vũ Quang (Hà Tĩnh) năm 1992 – một loài thú lớn mới với khoa học. Nhiều loài ở Việt Nam vẫn chưa được biết đầy đủ." } },
    { src: 4, icon: "🏷️", tag: { en: "Names", vi: "Tên gọi" },
      q: { en: "Does every species have one name used worldwide?", vi: "Mỗi loài có một tên dùng khắp thế giới không?" },
      a: { en: "Yes, a two-part scientific name: humans are ==Homo sapiens== and tigers are Panthera tigris.",
           vi: "Có, một tên khoa học gồm hai phần: người là Homo sapiens, hổ là Panthera tigris." } }
  ];
  s["4.4"].extend = [
    { src: 0, icon: "🐟", tag: { en: "Answer", vi: "Đáp án" },
      q: { en: "What does the whole fish key look like as statements?", vi: "Toàn bộ khóa cá viết theo cặp nhận định ra sao?" },
      a: { en: "1a stripes → 2; 1b no stripes → horn shark. 2a stripes vertical → 3; 2b not vertical → zebra fish. 3a fins have spines → dragon fish; 3b no spines → clown fish.",
           vi: "1a có sọc → 2; 1b không sọc → cá mập sừng. 2a sọc thẳng đứng → 3; 2b không thẳng đứng → cá ngựa vằn. 3a vây có gai → cá rồng; 3b vây không gai → cá hề." } },
    { src: 1, icon: "⚠️", tag: { en: "Careful", vi: "Lưu ý" },
      q: { en: "Can a key name any organism?", vi: "Khóa có gọi tên được mọi sinh vật không?" },
      a: { en: "No – only the organisms it was written for. Meet a new one that is not in the key and ==the key will give a wrong name==.",
           vi: "Không – chỉ những sinh vật mà khóa được viết cho. Gặp một sinh vật mới không có trong khóa thì khóa sẽ cho ra tên sai." } },
    { src: 2, icon: "📱", tag: { en: "Technology", vi: "Công nghệ" },
      q: { en: "Can a phone app identify a plant?", vi: "Ứng dụng điện thoại nhận biết được cây không?" },
      a: { en: "Apps can name plants, birds and insects from a photo, but scientists ==still use keys to check carefully==.",
           vi: "Ứng dụng có thể gọi tên cây, chim, côn trùng từ một bức ảnh, nhưng nhà khoa học vẫn dùng khóa để kiểm tra kĩ." } },
    { src: 3, icon: "🌳", tag: { en: "Vietnam", vi: "Việt Nam" },
      q: { en: "How do researchers survey a national park?", vi: "Nhà nghiên cứu khảo sát vườn quốc gia thế nào?" },
      a: { en: "Parks such as Cuc Phuong and Cat Tien hold thousands of plant and animal species. Researchers identify them with ==keys written for each group== of organisms.",
           vi: "Các vườn như Cúc Phương, Cát Tiên có hàng nghìn loài thực vật và động vật. Nhà nghiên cứu nhận biết chúng bằng khóa viết riêng cho từng nhóm sinh vật." } },
    { src: 4, icon: "🦴", tag: { en: "Groups", vi: "Nhóm" },
      q: { en: "What is a vertebrate?", vi: "Động vật có xương sống là gì?" },
      a: { en: "An animal with a ==backbone==. Vertebrates form 5 classes: fish, amphibians, reptiles, birds and mammals.",
           vi: "Động vật có xương sống. Chúng gồm 5 lớp: cá, lưỡng cư, bò sát, chim và thú." } },
    { src: 5, icon: "🐠", tag: { en: "Groups", vi: "Nhóm" },
      q: { en: "How are fish different from amphibians?", vi: "Cá khác lưỡng cư thế nào?" },
      a: { en: "Fish: scales, fins, breathe with gills, no legs. Amphibians such as frogs: moist, smooth skin with no scales; tadpoles live in water with gills, ==adults have legs and lungs==.",
           vi: "Cá: có vảy, vây, thở bằng mang, không có chân. Lưỡng cư như ếch: da ẩm, trơn, không vảy; nòng nọc sống dưới nước thở bằng mang, con trưởng thành có chân và phổi." } },
    { src: 6, icon: "🦎", tag: { en: "Groups", vi: "Nhóm" },
      q: { en: "How do reptiles, birds and mammals differ?", vi: "Bò sát, chim và thú khác nhau thế nào?" },
      a: { en: "Reptiles: dry scaly skin, most have legs (not snakes), eggs with leathery shells. Birds: feathers, wings, a beak. Mammals: fur or hair, feed young on milk. ==All three breathe with lungs==.",
           vi: "Bò sát: da khô có vảy, đa số có chân (rắn thì không), trứng vỏ dai. Chim: lông vũ, cánh, mỏ. Thú: lông mao, nuôi con bằng sữa. Cả ba đều thở bằng phổi." } },
    { src: 7, icon: "🕷️", tag: { en: "Groups", vi: "Nhóm" },
      q: { en: "What are animals without a backbone called?", vi: "Động vật không có xương sống gọi là gì?" },
      a: { en: "==Invertebrates==. Insects: 6 legs, body in 3 parts, often wings. Arachnids: 8 legs (spiders). Crustaceans: hard shell, many legs (crab, water louse). Molluscs: soft body, often a shell (snail, slug).",
           vi: "Động vật không xương sống. Côn trùng: 6 chân, cơ thể 3 phần, nhiều loài có cánh. Hình nhện: 8 chân. Giáp xác: vỏ cứng, nhiều chân (cua, rận nước). Thân mềm: thân mềm, thường có vỏ (ốc, sên)." } },
    { src: 8, icon: "🥚", tag: { en: "Groups", vi: "Nhóm" },
      q: { en: "Which animals lay eggs with shells?", vi: "Những con vật nào đẻ trứng có vỏ?" },
      a: { en: "==Reptiles and birds==, on land. Fish and amphibians lay eggs without hard shells in water (frog spawn dries out on land). Most mammals give birth to live young fed on milk, and have fur and outer ears.",
           vi: "Bò sát và chim, đẻ trên cạn. Cá và lưỡng cư đẻ trứng không vỏ cứng trong nước (trứng ếch khô đi trên cạn). Đa số thú đẻ con, nuôi con bằng sữa, có lông và tai ngoài." } },
    { src: 9, icon: "🦖", tag: { en: "History", vi: "Lịch sử" },
      q: { en: "How can we classify animals that died out long ago?", vi: "Làm sao phân loại những con vật đã chết từ rất lâu?" },
      a: { en: "From ==fossils== kept in sedimentary rock. Archaeopteryx had feathers and wings like a bird but teeth and a long bony tail like a reptile. Colours and soft parts rarely survive, so drawings are partly a guess.",
           vi: "Nhờ hoá thạch trong đá trầm tích. Chim thuỷ tổ có lông vũ và cánh như chim nhưng có răng và đuôi xương dài như bò sát. Màu sắc và phần mềm hiếm khi còn, nên tranh vẽ phần nào là phỏng đoán." } }
  ];
  s["4.5"].extend = [
    { src: 0, icon: "🌵", tag: { en: "Hint", vi: "Gợi ý" },
      q: { en: "Which two plant questions make a poor key?", vi: "Hai câu hỏi nào về cây không tốt cho khóa?" },
      a: { en: "'Is the plant tall?' and 'Does it have dark green leaves?' – people judge tall or dark differently. Counting petals or comparing leaf sides ==gives everyone the same answer==.",
           vi: "“Cây có cao không?” và “Lá có xanh đậm không?” – mỗi người đánh giá cao hay đậm khác nhau. Đếm cánh hoa hay so hai mặt lá thì ai cũng ra cùng câu trả lời." } },
    { src: 1, icon: "🔢", tag: { en: "Maths", vi: "Toán" },
      q: { en: "How many questions does a key need?", vi: "Một khóa cần bao nhiêu câu hỏi?" },
      a: { en: "Each question splits a group in two, so n organisms need ==at least n − 1== questions: 4 organisms need 3, 10 need 9.",
           vi: "Mỗi câu hỏi chia một nhóm làm hai, nên n sinh vật cần ít nhất n − 1 câu hỏi: 4 sinh vật cần 3, 10 sinh vật cần 9." } },
    { src: 2, icon: "🔍", tag: { en: "Tip", vi: "Mẹo" },
      q: { en: "Why avoid 'Is it bigger than the others?' in a key?", vi: "Vì sao tránh câu “Nó có to hơn những con khác không?”" },
      a: { en: "Someone using a key usually has ==only one specimen== in front of them. Use features that can be counted or measured.",
           vi: "Người dùng khóa thường chỉ có một mẫu vật trước mặt. Hãy dùng đặc điểm đếm được hoặc đo được." } },
    { src: 3, icon: "🐢", tag: { en: "Vietnam", vi: "Việt Nam" },
      q: { en: "Why does naming a species correctly matter?", vi: "Vì sao cần gọi đúng tên loài?" },
      a: { en: "Vietnam's Red Data Book lists threatened species such as the saola, the Tonkin snub-nosed monkey and the Hoan Kiem turtle. ==Identifying a species correctly== is the first step to protecting it.",
           vi: "Sách Đỏ Việt Nam ghi các loài bị đe doạ như sao la, voọc mũi hếch và rùa Hoàn Kiếm. Nhận biết đúng loài là bước đầu tiên để bảo vệ nó." } }
  ];
})((window.GAME_PAGE || []).find(function (p) { return p.book === "s7" && p.unit === 4; }));

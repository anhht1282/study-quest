// 📖 Book pages — Unit 6 Light (Science 8). Format: BOOKPAGE_GUIDE.md
// Our own wording of Learner's Book pages 190–232; diagrams drawn for this game after the book's ray diagrams,
// set-ups and colour diagrams (labels in English, data-vi for the helping language).
(function () {
  // ---------- small SVG helpers (every label is <text data-vi>) ----------
  var INK = 'currentColor';
  function svg(vb, body) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '" font-family="sans-serif" font-size="10">' + body + '</svg>';
  }
  // a drawing on its own white card: ink stays dark in the dark theme too
  function svgL(vb, body) {
    var v = vb.split(' ');
    return svg(vb, rect(v[0], v[1], v[2], v[3], '#ffffff', { s: false, rx: 8 }) + body.split('currentColor').join('#1d2730'));
  }
  // label: o.a anchor (middle), o.w bold, o.s size, o.c colour
  function t(x, y, en, vi, o) {
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.a || 'middle') + '" fill="' + (o.c || INK) + '"' +
      (o.w ? ' font-weight="bold"' : '') + (o.s ? ' font-size="' + o.s + '"' : '') + (o.i ? ' font-style="italic"' : '') +
      ' data-vi="' + vi + '">' + en + '</text>';
  }
  function ln(x1, y1, x2, y2, o) {
    o = o || {};
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (o.c || INK) + '" stroke-width="' + (o.w || 1) + '"' +
      (o.d ? ' stroke-dasharray="' + o.d + '"' : '') + ' stroke-linecap="round"/>';
  }
  function r1(v) { return Math.round(v * 10) / 10; }
  function rect(x, y, w, h, fill, o) {
    o = o || {};
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' + (o.rx ? ' rx="' + o.rx + '"' : '') + ' fill="' + fill + '"' +
      (o.s === false ? '' : ' stroke="' + (o.s || INK) + '" stroke-width="' + (o.sw || 0.8) + '"') + (o.op ? ' opacity="' + o.op + '"' : '') + '/>';
  }
  function circ(cx, cy, r, fill, o) {
    o = o || {};
    return '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r + '" fill="' + fill + '"' +
      (o.s === false ? '' : ' stroke="' + (o.s || INK) + '" stroke-width="' + (o.sw || 0.8) + '"') + (o.st ? ' style="' + o.st + '"' : '') + '/>';
  }
  function poly(pts, fill, o) {
    o = o || {};
    return '<polygon points="' + pts.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') + '" fill="' + fill + '"' +
      (o.s === false ? '' : ' stroke="' + (o.s || INK) + '" stroke-width="' + (o.sw || 0.8) + '"') + '/>';
  }
  function path(d, o) {
    o = o || {};
    return '<path d="' + d + '" fill="' + (o.f || 'none') + '" stroke="' + (o.c || INK) + '" stroke-width="' + (o.w || 1) + '"' + (o.d ? ' stroke-dasharray="' + o.d + '"' : '') + '/>';
  }
  // a ray with an arrowhead part of the way along (at = 0.55) or at its end (at = 1)
  function ray(x1, y1, x2, y2, c, at, w) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L;
    var f = at == null ? 0.55 : at, mx = x1 + dx * f, my = y1 + dy * f, s = 4.2;
    return ln(x1, y1, x2, y2, { c: c, w: w || 1.3 }) +
      poly([[mx + ux * s, my + uy * s], [mx - ux * s - uy * s * 0.8, my - uy * s + ux * s * 0.8], [mx - ux * s + uy * s * 0.8, my - uy * s - ux * s * 0.8]], c || INK, { s: false });
  }
  // point on a circle, angle in degrees measured anticlockwise from +x (y of the drawing goes down)
  function pt(cx, cy, r, a) { var q = a * Math.PI / 180; return [cx + r * Math.cos(q), cy - r * Math.sin(q)]; }
  // an angle mark from a1 to a2 (anticlockwise, degrees)
  function arc(cx, cy, r, a1, a2, c) {
    var p = pt(cx, cy, r, a1), q = pt(cx, cy, r, a2);
    return path('M' + r1(p[0]) + ' ' + r1(p[1]) + ' A' + r + ' ' + r + ' 0 0 0 ' + r1(q[0]) + ' ' + r1(q[1]), { c: c || INK, w: 0.9 });
  }
  // a plane mirror (line + hatching on the back) from x1 to x2 at height y; down = hatching below
  function mirror(x1, x2, y) {
    var s = ln(x1, y, x2, y, { w: 1.6 });
    for (var x = x1 + 3; x <= x2; x += 7) s += ln(x, y + 1, x - 5, y + 7, { w: 0.6 });
    return s;
  }
  var GLASS = '#cfe8f5', RAYC = '#c0392b', NORMC = '#7a7a7a';
  var SPEC = ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#3949ab', '#8e24aa'];
  var SPECN = [['red', 'đỏ'], ['orange', 'cam'], ['yellow', 'vàng'], ['green', 'lục'], ['blue', 'lam'], ['indigo', 'chàm'], ['violet', 'tím']];

  // ======================= 6.1 =======================
  // the law of reflection: i = r = 40°
  var P = [160, 130], A = pt(P[0], P[1], 110, 140), B = pt(P[0], P[1], 110, 40);
  var figReflect = svg('0 0 340 172',
    mirror(50, 270, 130) + t(274, 134, 'plane mirror', 'gương phẳng', { a: 'start' }) +
    ln(160, 130, 160, 28, { c: NORMC, d: '4 3' }) + t(160, 22, 'normal', 'pháp tuyến') +
    ray(A[0], A[1], P[0], P[1], RAYC) + ray(P[0], P[1], B[0], B[1], RAYC) +
    arc(160, 130, 28, 90, 140) + arc(160, 130, 28, 40, 90) +
    t(146, 100, 'i', 'i', { i: 1, w: 1 }) + t(174, 100, 'r', 'r', { i: 1, w: 1 }) +
    t(104, 112, 'incident ray', 'tia tới', { a: 'end' }) + t(216, 112, 'reflected ray', 'tia phản xạ', { a: 'start' }) +
    t(170, 160, 'i = angle of incidence     r = angle of reflection', 'i = góc tới     r = góc phản xạ', { s: 9 }));

  // a car mirror lets the driver see a cyclist behind (top view)
  var figCar = svg('0 0 330 200',
    circ(32, 26, 12, '#f6c343', { s: '#c99a17' }) + t(50, 30, 'Sun', 'Mặt Trời', { a: 'start' }) +
    ray(40, 36, 70, 140, '#c99a17', 0.6, 1) +
    // car (seen from above, driving up the page)
    rect(222, 28, 62, 128, '#d9534f', { rx: 16, s: '#8b2a27' }) + rect(230, 56, 46, 22, '#3b4652', { rx: 4, s: false }) +
    circ(240, 96, 8, '#f2d2a9', { s: '#6b4a2b' }) + rect(256, 88, 16, 18, '#e8d8b8', { rx: 3, s: false }) +
    ln(222, 74, 210, 74, { w: 1.4 }) + ln(203, 78, 221, 75.5, { c: '#9fd3ff', w: 3 }) +
    t(196, 66, 'car mirror', 'gương xe', { a: 'end' }) + t(300, 100, 'driver', 'người lái', { a: 'start' }) + ln(248, 98, 296, 98, { w: 0.6 }) +
    // cyclist
    ln(80, 150, 80, 194, { w: 2.5, c: '#444' }) + '<ellipse cx="80" cy="168" rx="10" ry="7" fill="#5b5fc7"/>' + circ(80, 168, 5, '#f2a94a', { s: false }) +
    t(64, 190, 'cyclist', 'người đi xe đạp', { a: 'end' }) +
    ray(86, 160, 212, 77, '#2e8b57', 0.5) + ray(212, 77, 236, 93, '#2e8b57', 0.75) +
    t(150, 150, 'incident ray', 'tia tới', { a: 'start', c: '#2e8b57' }) + t(300, 16, 'reflected ray', 'tia phản xạ', { a: 'end', c: '#2e8b57' }) + ln(262, 19, 226, 84, { w: 0.6 }));

  // the four steps of a ray diagram (step 5 is figReflect)
  function stepBox(x, n, parts) {
    var Q = [x + 62, 74], S = pt(Q[0], Q[1], 62, 140);
    var s = rect(x, 6, 120, 92, 'none', { s: '#b8c4cc', rx: 6 }) + t(x + 8, 20, String(n), String(n), { a: 'start', w: 1, s: 11 }) +
      mirror(x + 14, x + 112, 74);
    var mid = pt(Q[0], Q[1], 34, 140);
    s += ray(S[0], S[1], mid[0], mid[1], RAYC, 1);
    if (parts > 1) s += ln(mid[0], mid[1], Q[0], Q[1], { c: RAYC, w: 1.3 });
    if (parts > 2) s += ln(Q[0], Q[1], Q[0], 22, { c: NORMC, d: '3 3' });
    if (parts > 3) s += arc(Q[0], Q[1], 20, 90, 140) + t(Q[0] - 9, 46, 'i', 'i', { i: 1, w: 1 });
    return s;
  }
  var figDrawSteps = svg('0 0 520 128',
    stepBox(4, 1, 1) + stepBox(132, 2, 2) + stepBox(260, 3, 3) + stepBox(388, 4, 4) +
    t(64, 116, 'ray + mirror', 'tia + gương', { s: 9 }) + t(192, 116, 'extend the ray', 'kéo dài tia', { s: 9 }) +
    t(320, 116, 'draw the normal', 'vẽ pháp tuyến', { s: 9 }) + t(448, 116, 'measure i', 'đo góc i', { s: 9 }));

  // investigation set-up (seen from above)
  var M61 = [175, 40];
  var figSetup61 = svgL('0 0 340 200',
    poly([[40, 46], [300, 46], [320, 186], [20, 186]], '#ffffff', { s: '#9aa' }) + t(306, 178, 'white paper', 'giấy trắng', { a: 'end', s: 9 }) +
    rect(100, 30, 150, 14, '#c9d6df', { s: '#5f7380' }) + t(256, 26, 'mirror', 'gương', { a: 'start' }) +
    circ(106, 46, 6, '#a07850', { s: false }) + circ(244, 46, 6, '#a07850', { s: false }) + t(94, 26, 'modelling clay', 'đất nặn', { a: 'end' }) + ln(96, 30, 104, 42, { w: 0.6 }) +
    ln(175, 44, 175, 150, { c: NORMC, d: '4 3' }) + t(178, 160, 'normal', 'pháp tuyến', { a: 'start', s: 9 }) +
    rect(54, 150, 30, 20, '#555', { rx: 3, s: false }) + t(69, 182, 'ray box', 'hộp chiếu tia', { s: 9 }) +
    path('M54 160 C40 160 36 176 22 176', { w: 1.2 }) + t(4, 197, 'to power supply', 'tới nguồn điện', { a: 'start', s: 8 }) +
    ray(84, 155, 175, 44, '#e0a800', 0.55, 1.6) + ray(175, 44, 266, 155, '#e0a800', 0.5, 1.6) +
    path('M118 108 l6 6 m0 -6 l-6 6 M146 74 l6 6 m0 -6 l-6 6 M226 108 l6 6 m0 -6 l-6 6 M198 74 l6 6 m0 -6 l-6 6', { w: 0.9 }) +
    t(256, 108, 'pencil marks', 'dấu bút chì', { a: 'start', s: 9 }) + ln(236, 112, 254, 105, { w: 0.6 }));

  // ======================= 6.2 =======================
  function bar(y, w, en, vi, num, col) {
    return t(58, y + 12, en, vi, { a: 'end' }) + rect(64, y, w, 16, col, { s: false }) + t(70 + w, y + 12, num, num, { a: 'start', w: 1 });
  }
  var figSpeed = svg('0 0 340 110',
    t(170, 14, 'Speed of light in km/s', 'Tốc độ ánh sáng (km/s)', { w: 1 }) +
    bar(26, 200, 'air', 'không khí', '300 000', '#9ecae1') + bar(52, 150, 'water', 'nước', '225 000', '#4292c6') +
    bar(78, 133.3, 'glass', 'thuỷ tinh', '200 000', '#2171b5'));

  // refraction at a boundary: into = air → glass (towards the normal); else glass → air (away from the normal)
  function refraction(into) {
    var Q = [170, 92], s = rect(20, 92, 300, 80, GLASS, { s: false }) + ln(20, 92, 320, 92, { w: 1.2 }) +
      t(24, 86, 'air', 'không khí', { a: 'start' }) + t(24, 106, 'glass or water', 'thuỷ tinh hoặc nước', { a: 'start' }) +
      ln(170, 14, 170, 170, { c: NORMC, d: '4 3' }) + t(170, 10, 'normal', 'pháp tuyến');
    if (into) {
      var a = pt(Q[0], Q[1], 105, 140), b = pt(Q[0], Q[1], 85, 300), c = pt(Q[0], Q[1], 70, 320);
      s += ray(a[0], a[1], Q[0], Q[1], RAYC) + ray(Q[0], Q[1], b[0], b[1], RAYC) + ln(Q[0], Q[1], c[0], c[1], { c: NORMC, d: '2 3' }) +
        arc(170, 92, 26, 90, 140) + arc(170, 92, 26, 270, 300) +
        t(88, 34, 'incident ray', 'tia tới', { a: 'end' }) + t(222, 156, 'refracted ray', 'tia khúc xạ', { a: 'start' }) +
        t(150, 64, 'i', 'i', { i: 1, w: 1 }) + t(178, 126, 'r', 'r', { i: 1, w: 1 }) +
        t(246, 52, 'i = angle of incidence', 'i = góc tới', { s: 9 }) + t(246, 64, 'r = angle of refraction', 'r = góc khúc xạ', { s: 9 }) +
        t(222, 126, 'bent towards the normal', 'lệch lại gần pháp tuyến', { a: 'start', s: 9 });
    } else {
      var d = pt(Q[0], Q[1], 85, 240), e = pt(Q[0], Q[1], 105, 41), g = pt(Q[0], Q[1], 70, 60);
      s += ray(d[0], d[1], Q[0], Q[1], RAYC) + ray(Q[0], Q[1], e[0], e[1], RAYC) + ln(Q[0], Q[1], g[0], g[1], { c: NORMC, d: '2 3' }) +
        arc(170, 92, 26, 240, 270) + arc(170, 92, 26, 41, 90) +
        t(122, 164, 'incident ray', 'tia tới', { a: 'end' }) + t(252, 30, 'refracted ray', 'tia khúc xạ', { a: 'start' }) +
        t(162, 128, 'i', 'i', { i: 1, w: 1 }) + t(186, 74, 'r', 'r', { i: 1, w: 1 }) +
        t(84, 40, 'i = angle of incidence', 'i = góc tới', { s: 9 }) + t(84, 52, 'r = angle of refraction', 'r = góc khúc xạ', { s: 9 }) +
        t(334, 74, 'bent away from the normal', 'lệch ra xa pháp tuyến', { a: 'end', s: 9 });
    }
    return svgL('0 0 340 176', s);
  }
  var figInto = refraction(true), figOut = refraction(false);

  // roller skates: one wheel reaches the grass first
  function axle(cx, cy, ang) { // ang: direction of the axle (deg)
    var p = pt(cx, cy, 14, ang), q = pt(cx, cy, 14, ang + 180);
    return ln(p[0], p[1], q[0], q[1], { w: 2.2, c: '#555' }) + circ(p[0], p[1], 4, '#f39c12', { s: '#7a4a00' }) + circ(q[0], q[1], 4, '#f39c12', { s: '#7a4a00' });
  }
  var figSkates = svgL('0 0 320 170',
    rect(10, 6, 300, 84, '#e3e3e3', { s: false }) + rect(10, 90, 300, 76, '#b7e1a1', { s: false }) + ln(10, 90, 310, 90, { w: 1 }) +
    t(304, 20, 'hard surface: fast', 'mặt cứng: nhanh', { a: 'end' }) + t(16, 160, 'grass: slow', 'cỏ: chậm', { a: 'start' }) +
    axle(70, 22, 35) + axle(110, 50, 35) + axle(144, 76, 35) + axle(178, 112, 58) + axle(208, 150, 58) +
    ln(70, 22, 144, 76, { c: '#1e6fb8', d: '3 3' }) + ln(144, 76, 220, 132, { c: NORMC, d: '2 4' }) + ray(144, 76, 208, 150, '#1e6fb8', 0.6) +
    t(226, 128, 'straight on', 'đi thẳng', { a: 'start', s: 9, c: NORMC }) + t(214, 162, 'new direction', 'hướng mới', { a: 'start', s: 9 }));

  var figLens = svg('0 0 320 120',
    path('M150 12 Q178 60 150 108 Q122 60 150 12 Z', { f: GLASS, w: 1.2 }) + t(150, 118, 'lens', 'thấu kính') +
    ray(20, 36, 146, 36, RAYC, 0.5) + ray(20, 60, 150, 60, RAYC, 0.5) + ray(20, 84, 146, 84, RAYC, 0.5) +
    ray(154, 36, 250, 60, RAYC, 0.6) + ray(158, 60, 250, 60, RAYC, 0.6) + ray(154, 84, 250, 60, RAYC, 0.6) +
    ln(250, 60, 290, 50, { c: RAYC, w: 1 }) + ln(250, 60, 290, 70, { c: RAYC, w: 1 }) +
    t(20, 24, 'light rays', 'các tia sáng', { a: 'start' }) + t(250, 46, 'the rays meet', 'các tia gặp nhau'));

  // Activity 6.2.1: coin in a cup, pencil in water
  var figCoin = svg('0 0 340 150',
    ln(10, 130, 160, 130) + path('M40 50 L48 130 L120 130 L128 50', { w: 1.6 }) + rect(54, 124, 18, 5, '#c9a227', { s: '#7a6010' }) +
    ln(63, 124, 150, 20, { c: NORMC, d: '3 3' }) + ray(128, 46, 150, 20, RAYC, 1) + t(150, 12, 'view from here', 'nhìn từ đây', { a: 'end', s: 9 }) +
    t(30, 70, 'cup', 'cốc', { a: 'end' }) + t(52, 146, 'coin', 'đồng xu', { a: 'start' }) +
    // pencil in a glass of water
    ln(180, 130, 330, 130) + rect(214, 70, 76, 60, GLASS, { s: false }) + path('M210 40 L214 130 L290 130 L294 40', { w: 1.4 }) +
    ln(212, 70, 292, 70, { c: '#4292c6' }) + ln(300, 20, 276, 70, { c: '#d35400', w: 4 }) + ln(268, 72, 236, 126, { c: '#d35400', w: 4 }) +
    t(206, 60, 'glass', 'cốc thuỷ tinh', { a: 'end' }) + t(206, 100, 'water', 'nước', { a: 'end' }) + t(306, 30, 'pencil', 'bút chì', { a: 'start' }));

  var figBlock = svgL('0 0 340 190',
    rect(120, 10, 180, 116, '#ffffff', { s: '#9aa' }) + t(296, 120, 'large sheet of white paper', 'tờ giấy trắng lớn', { a: 'end', s: 9 }) +
    rect(180, 40, 90, 50, GLASS, { s: '#5f7380' }) + t(225, 30, 'rectangular glass block', 'khối thuỷ tinh hình hộp chữ nhật', { s: 9 }) +
    poly([[70, 160], [92, 140], [104, 152], [82, 172]], '#666', { s: false }) + t(110, 172, 'ray box', 'hộp chiếu tia', { a: 'start', s: 9 }) +
    rect(10, 160, 40, 24, '#ddd') + t(30, 176, 'power', 'nguồn', { s: 8 }) + path('M50 170 C60 170 66 166 76 164', { w: 1 }) +
    ray(98, 146, 205, 90, '#e0a800', 0.4, 1.6) + path('M146 116 l6 6 m0 -6 l-6 6', { w: 0.9 }) +
    t(150, 140, 'mark about 5 cm from the block', 'đánh dấu cách khối khoảng 5 cm', { a: 'start', s: 8 }));

  // ======================= 6.3 =======================
  var figNewton = svg('0 0 340 150',
    rect(6, 10, 14, 130, '#6d5a4a', { s: false }) + rect(6, 58, 14, 6, '#fff7d0', { s: false }) + t(24, 50, 'hole', 'lỗ', { a: 'start', s: 9 }) +
    t(4, 148, 'window shutter', 'cửa chớp', { a: 'start', s: 8 }) + ray(20, 61, 120, 70, '#e0a800', 0.6, 2.4) + t(60, 82, 'sunlight', 'ánh sáng Mặt Trời', { s: 9 }) +
    poly([[118, 98], [160, 98], [139, 44]], GLASS, { s: '#5f7380' }) + t(139, 114, 'glass prism', 'lăng kính thuỷ tinh', { s: 9 }) +
    SPEC.map(function (c, i) { return ln(148, 72, 300, 40 + i * 9, { c: c, w: 3 }); }).join('') +
    rect(300, 30, 10, 80, '#f4f4f4', { s: '#888' }) + t(306, 124, 'screen', 'màn', { s: 9 }));

  var figSpectrum = svg('0 0 340 70',
    '<defs><linearGradient id="u6pg-spec" x1="0" x2="1" y1="0" y2="0">' + SPEC.map(function (c, i) { return '<stop offset="' + (i / 6).toFixed(3) + '" stop-color="' + c + '"/>'; }).join('') + '</linearGradient></defs>' +
    rect(20, 8, 300, 28, 'url(#u6pg-spec)', { s: false }) +
    SPECN.map(function (n, i) { return t(20 + i * 50, 52, n[0], n[1], { s: 9 }); }).join('') +
    t(170, 66, 'R  O  Y  G  B  I  V', 'R  O  Y  G  B  I  V', { w: 1, s: 9 }));

  var figPrism = svg('0 0 340 162',
    poly([[110, 130], [200, 130], [155, 30]], GLASS, { s: '#5f7380' }) + t(155, 146, 'triangular prism', 'lăng kính tam giác', { s: 9 }) +
    ray(10, 98, 128, 86, '#888', 0.5, 2.2) + t(14, 88, 'white light', 'ánh sáng trắng', { a: 'start', s: 9 }) +
    ln(128, 86, 176, 84, { c: '#bbb', w: 3 }) +
    SPEC.map(function (c, i) { return ln(176, 84, 320, 66 + i * 11, { c: c, w: 2.2 }); }).join('') +
    t(318, 58, 'red: smallest angle', 'đỏ: lệch ít nhất', { a: 'end', s: 9, c: '#c62828' }) +
    t(334, 158, 'violet: largest angle', 'tím: lệch nhiều nhất', { a: 'end', s: 9, c: '#7b1fa2' }) + ln(306, 149, 316, 140, { w: 0.6 }));

  var bow = '';
  SPEC.forEach(function (c, i) { var r = 92 - i * 5; bow += path('M' + (250 - r) + ' 150 A' + r + ' ' + r + ' 0 0 1 ' + (250 + r) + ' 150', { c: c, w: 5 }); });
  var rainDrops = '';
  for (var k = 0; k < 26; k++) { var x = 190 + (k * 37) % 130, y = 30 + (k * 53) % 90; rainDrops += ln(x, y, x - 2, y + 7, { c: '#5b8fd6', w: 1 }); }
  var figRainbow = svgL('0 0 340 160',
    rect(0, 0, 340, 150, '#eaf3fb', { s: false }) + bow + rainDrops + ln(0, 150, 340, 150) +
    circ(26, 26, 14, '#f6c343', { s: '#c99a17' }) + t(46, 22, 'Sun behind you', 'Mặt Trời sau lưng em', { a: 'start', s: 9 }) +
    circ(96, 112, 6, '#f2d2a9') + ln(96, 118, 96, 140, { w: 2 }) + ln(96, 140, 90, 150, { w: 2 }) + ln(96, 140, 102, 150, { w: 2 }) + ln(96, 124, 104, 132, { w: 2 }) +
    ray(36, 38, 220, 74, '#c99a17', 0.5, 1.2) + ray(220, 74, 102, 110, '#e53935', 0.55, 1.2) +
    t(272, 22, 'rain in front of you', 'mưa phía trước', { s: 9 }) + t(14, 72, 'light comes back', 'ánh sáng quay lại', { s: 8, a: 'start' }) + t(14, 83, 'from the drops', 'từ các giọt nước', { s: 8, a: 'start' }));

  var figPrismSetup = svg('0 0 340 120',
    poly([[20, 104], [70, 78], [78, 92], [28, 118]], '#666', { s: false }) + t(20, 74, 'ray box', 'hộp chiếu tia', { a: 'start', s: 9 }) +
    ray(74, 85, 150, 50, '#888', 0.5, 1.8) + t(100, 50, 'incident ray', 'tia tới', { a: 'end', s: 9 }) +
    poly([[140, 70], [180, 70], [160, 30]], GLASS, { s: '#5f7380' }) + t(160, 84, 'glass prism', 'lăng kính thuỷ tinh', { s: 9 }) +
    SPEC.map(function (c, i) { return ln(170, 52, 300, 40 + i * 8, { c: c, w: 1.6 }); }).join('') + rect(300, 30, 6, 70, '#f4f4f4', { s: '#888' }) + t(303, 112, 'screen', 'màn', { s: 9 }) +
    t(230, 16, 'eye never closer than about 1 m', 'mắt không lại gần hơn khoảng 1 m', { s: 9, c: '#c0392b' }));

  // ======================= 6.4 =======================
  var figPrimary = svg('0 0 330 50',
    rect(10, 8, 96, 30, '#e53935', { s: false }) + t(58, 28, 'red', 'đỏ', { c: '#fff', w: 1 }) +
    rect(117, 8, 96, 30, '#2e9e48', { s: false }) + t(165, 28, 'green', 'lục', { c: '#fff', w: 1 }) +
    rect(224, 8, 96, 30, '#1e6fe0', { s: false }) + t(272, 28, 'blue', 'lam', { c: '#fff', w: 1 }));

  var BL = 'mix-blend-mode:screen';
  var figVenn = svg('0 0 300 200',
    rect(0, 0, 300, 200, '#111', { s: false, rx: 8 }) + '<g style="isolation:isolate">' +
    circ(150, 72, 52, '#ff0000', { s: false, st: BL }) + circ(182, 124, 52, '#00ff00', { s: false, st: BL }) + circ(118, 124, 52, '#0000ff', { s: false, st: BL }) + '</g>' +
    t(150, 44, 'red', 'đỏ', { c: '#fff', w: 1 }) + t(208, 146, 'green', 'lục', { c: '#111', w: 1 }) + t(92, 146, 'blue', 'lam', { c: '#fff', w: 1 }) +
    t(184, 98, 'yellow', 'vàng', { c: '#111', s: 9 }) + t(116, 98, 'magenta', 'đỏ cánh sen', { c: '#111', s: 9 }) + t(150, 158, 'cyan', 'lục lam', { c: '#111', s: 9 }) +
    t(150, 110, 'white', 'trắng', { c: '#111', s: 9, w: 1 }));

  // a filter: white light (seven colours) arrives; only `keep` gets through
  function sevenIn(x1, x2, y0) { return SPEC.map(function (c, i) { return ray(x1, y0 + i * 9, x2, y0 + i * 9, c, 1, 1.6); }).join(''); }
  var figRedFilter = svg('0 0 320 100',
    t(60, 12, 'white light', 'ánh sáng trắng', { s: 9 }) + sevenIn(16, 104, 22) + rect(106, 10, 8, 82, '#e53935', { s: false }) +
    t(110, 100, 'red filter', 'tấm lọc đỏ', { s: 9 }) + ray(114, 22, 260, 22, '#e53935', 1, 1.8) + t(264, 26, 'red only', 'chỉ có đỏ', { a: 'start', s: 9 }) +
    t(190, 72, 'six colours absorbed', 'sáu màu bị hấp thụ', { s: 9 }));

  var figTwoFilters = svg('0 0 330 110',
    t(56, 12, 'white light', 'ánh sáng trắng', { s: 9 }) + sevenIn(12, 98, 22) + rect(100, 10, 8, 82, '#2e9e48', { s: false }) +
    t(104, 106, 'green filter', 'tấm lọc lục', { s: 9 }) + ray(108, 49, 196, 49, '#2e9e48', 1, 1.8) +
    t(152, 28, 'only green', 'chỉ có lục', { s: 9 }) + t(152, 40, 'passes through', 'đi qua', { s: 9 }) + rect(198, 10, 8, 82, '#e53935', { s: false }) +
    t(202, 106, 'red filter', 'tấm lọc đỏ', { s: 9 }) + t(214, 46, 'no green light', 'không có ánh sáng lục', { a: 'start', s: 9 }) +
    t(214, 58, 'passes through', 'đi qua', { a: 'start', s: 9 }));

  // a yellow flower in white light
  var petals = '';
  for (var pp = 0; pp < 8; pp++) { var pa = pt(120, 120, 22, pp * 45); petals += '<ellipse cx="' + r1(pa[0]) + '" cy="' + r1(pa[1]) + '" rx="15" ry="7" transform="rotate(' + (-pp * 45) + ' ' + r1(pa[0]) + ' ' + r1(pa[1]) + ')" fill="#f9d423" stroke="#c9a200" stroke-width="0.6"/>'; }
  var figFlower = svg('0 0 320 160',
    petals + circ(120, 120, 10, '#f39c12', { s: false }) +
    SPEC.map(function (c, i) { return ray(40 + i * 8, 14, 104 + i * 8, 112, c, 1, 1.3); }).join('') + t(60, 10, 'white light', 'ánh sáng trắng', { s: 9 }) +
    ray(128, 112, 228, 34, '#e5c100', 0.6, 2) + t(236, 30, 'yellow light reflected', 'ánh sáng vàng được phản xạ', { a: 'start', s: 9 }) +
    t(170, 130, 'yellow surface absorbs', 'mặt màu vàng hấp thụ', { s: 9, a: 'start' }) + t(170, 142, 'the other six colours', 'sáu màu còn lại', { s: 9, a: 'start' }));

  function ball(cx, fill, out) {
    var s = SPEC.map(function (c, i) { return ray(cx - 40 + i * 5, 10, cx - 10 + i * 5, 62, c, 1, 1.1); }).join('') + circ(cx, 86, 22, fill, { s: '#333' });
    if (out === 'red') s += ray(cx + 8, 62, cx + 40, 14, '#e53935', 0.7, 1.4);
    if (out === 'all') s += SPEC.map(function (c, i) { return ray(cx + i * 5, 62, cx + 30 + i * 5, 12, c, 1, 1.1); }).join('');
    return s;
  }
  var figBalls = svg('0 0 330 130',
    ball(60, '#222', '') + ball(170, '#d32f2f', 'red') + ball(270, '#ffffff', 'all') +
    t(60, 124, 'black: absorbs all', 'đen: hấp thụ tất cả', { s: 9 }) + t(170, 124, 'red: reflects red', 'đỏ: phản xạ màu đỏ', { s: 9 }) +
    t(270, 124, 'white: reflects all', 'trắng: phản xạ tất cả', { s: 9 }));

  function cube(x, y, face) {
    var side = face === '#111' ? '#000' : face;
    return rect(x, y + 8, 34, 34, face, { s: '#222' }) + poly([[x, y + 8], [x + 8, y], [x + 42, y], [x + 34, y + 8]], side, { s: '#222' }) +
      poly([[x + 34, y + 8], [x + 42, y], [x + 42, y + 34], [x + 34, y + 42]], side, { s: '#222' }) +
      rect(x, y + 8, 34, 34, '#000', { s: false, op: face === '#111' ? 0 : 0.05 });
  }
  var figCubes = svgL('0 0 320 170',
    rect(10, 4, 130, 50, '#ffffff', { s: '#aaa' }) + cube(24, 8, '#1e6fe0') + cube(84, 8, '#e53935') + t(150, 34, 'in white light', 'trong ánh sáng trắng', { a: 'start' }) +
    rect(10, 60, 130, 50, '#4aa3f0', { s: false }) + cube(24, 64, '#1e6fe0') + cube(84, 64, '#111') + t(150, 90, 'in blue light', 'trong ánh sáng lam', { a: 'start' }) +
    rect(10, 116, 130, 50, '#ef5350', { s: false }) + cube(24, 120, '#111') + cube(84, 120, '#e53935') + t(150, 146, 'in red light', 'trong ánh sáng đỏ', { a: 'start' }));

  function slider(y, en, vi, v, c) {
    return t(16, y - 4, en, vi, { a: 'start', s: 9 }) + rect(16, y, 160, 6, '#e6e6e6', { s: false, rx: 3 }) + rect(16, y, 160 * v / 255, 6, c, { s: false, rx: 3 }) +
      circ(16 + 160 * v / 255, y + 3, 5, '#fff', { s: '#666' }) + t(186, y + 7, String(v), String(v), { a: 'start', s: 9 });
  }
  var figRGB = svgL('0 0 320 120',
    rect(6, 4, 308, 112, '#fafafa', { s: '#bbb', rx: 6 }) + t(16, 18, 'bright red', 'đỏ tươi', { a: 'start', w: 1 }) +
    slider(36, 'R', 'R', 255, '#e53935') + slider(64, 'G', 'G', 0, '#2e9e48') + slider(92, 'B', 'B', 0, '#1e6fe0') +
    rect(236, 30, 64, 64, '#ff0000', { s: '#333', rx: 4 }) + t(268, 108, 'the colour', 'màu tạo ra', { s: 9 }));

  // ======================= 6.5 =======================
  var stars = '';
  for (var sN = 0; sN < 40; sN++) stars += circ((sN * 71) % 320 + 4, (sN * 37) % 150 + 4, (sN % 3) * 0.4 + 0.5, '#fff', { s: false });
  function spiral(cx, cy, R, col) {
    var s = '';
    [0, 180].forEach(function (off) {
      var d = '';
      for (var a = 0; a <= 540; a += 15) { var rr = 4 + R * a / 540, p = pt(cx, cy, rr, a + off); d += (a ? ' L' : 'M') + r1(p[0]) + ' ' + r1(p[1] * 0.55 + cy * 0.45); }
      s += path(d, { c: col, w: 3.2 });
    });
    return s + '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (R * 0.22) + '" ry="' + (R * 0.14) + '" fill="#fff6d5"/>';
  }
  var figMilkyWay = svg('0 0 330 160',
    rect(0, 0, 330, 160, '#0b1530', { s: false, rx: 8 }) + stars + spiral(90, 80, 56, '#8fb3ff') +
    circ(118, 92, 3, '#ffd54f', { s: false }) + ln(120, 94, 150, 128, { c: '#fff', w: 0.7 }) + t(152, 138, 'our Sun is in one arm', 'Mặt Trời ở trên một nhánh', { a: 'start', c: '#fff', s: 9 }) +
    t(90, 16, 'seen from far away: a spiral', 'nhìn từ rất xa: xoắn ốc', { c: '#fff', s: 9 }) +
    path('M200 70 Q260 40 320 62', { c: '#c9d6ff', w: 10 }) + t(262, 96, 'from inside: a milky band', 'từ bên trong: một dải màu sữa', { c: '#fff', s: 9 }) +
    t(262, 108, 'across the night sky', 'vắt ngang bầu trời đêm', { c: '#fff', s: 9 }));

  var blobs = '';
  [[250, 70, 7], [262, 80, 5], [238, 86, 6], [270, 64, 4], [254, 96, 4], [230, 70, 3], [276, 90, 3]].forEach(function (b) { blobs += circ(b[0], b[1], b[2], '#ffb3c7', { s: false }); });
  var figShapes = svg('0 0 330 150',
    rect(0, 0, 330, 150, '#0b1530', { s: false, rx: 8 }) + stars + spiral(60, 76, 44, '#8fb3ff') +
    '<ellipse cx="160" cy="78" rx="40" ry="22" fill="#c9d6ff" opacity="0.6" transform="rotate(-25 160 78)"/><ellipse cx="160" cy="78" rx="16" ry="9" fill="#fff6d5" transform="rotate(-25 160 78)"/>' +
    blobs + t(60, 136, 'spiral', 'xoắn ốc', { c: '#fff', w: 1 }) + t(160, 136, 'elliptical', 'hình elip', { c: '#fff', w: 1 }) + t(255, 136, 'irregular', 'không đều', { c: '#fff', w: 1 }));

  var figContents = svg('0 0 330 120',
    rect(4, 4, 322, 112, '#0b1530', { s: false, rx: 8 }) + stars.replace(/r="(\d\.?\d*)"/g, 'r="$1"') +
    rect(20, 20, 68, 30, '#3a4a7a', { rx: 6, s: false }) + t(54, 39, 'stellar dust', 'bụi sao', { c: '#fff', s: 9 }) +
    rect(96, 20, 68, 30, '#3a4a7a', { rx: 6, s: false }) + t(130, 39, 'gas', 'khí', { c: '#fff', s: 9 }) +
    rect(172, 20, 68, 30, '#3a4a7a', { rx: 6, s: false }) + t(206, 39, 'stars', 'các ngôi sao', { c: '#fff', s: 9 }) +
    rect(248, 20, 68, 30, '#3a4a7a', { rx: 6, s: false }) + t(282, 39, 'solar systems', 'các hệ mặt trời', { c: '#fff', s: 9 }) +
    path('M54 52 Q54 74 165 80 Q282 74 282 52', { c: '#ffd54f', w: 1.2, d: '4 3' }) +
    t(165, 100, 'held together by gravity', 'được lực hấp dẫn giữ lại với nhau', { c: '#ffd54f', w: 1 }));

  var grains = '';
  for (var gN = 0; gN < 60; gN++) grains += circ(34 + (gN * 37) % 76, 62 + (gN * 53) % 64, 1.6, '#c8a25a', { s: false });
  var figEstimate = svg('0 0 330 140',
    path('M24 40 L30 130 L114 130 L120 40', { w: 1.4 }) + rect(30, 56, 84, 74, '#ecd9a8', { s: false, op: 0.6 }) + grains +
    t(72, 30, 'large container: L', 'bình lớn: L', { s: 9 }) +
    path('M200 90 L203 130 L243 130 L246 90', { w: 1.4 }) + rect(203, 110, 40, 20, '#ecd9a8', { s: false }) + t(224, 80, 'small container: S', 'bình nhỏ: S', { s: 9 }) +
    t(224, 66, 'G grains counted', 'đếm được G hạt', { s: 9 }) + ray(124, 100, 196, 112, INK, 1, 1) +
    t(250, 26, 'grains in L ≈ G × L ÷ S', 'số hạt trong bình lớn ≈ G × L ÷ S', { w: 1, s: 10 }));

  // ======================= 6.6 =======================
  var belt = '';
  for (var bN = 0; bN < 90; bN++) { var ba = bN * 41 % 360, br = 70 + (bN * 13) % 18; var bp = pt(165, 100, br, ba); belt += circ(bp[0], 100 + (bp[1] - 100) * 0.62, 1.2, '#8d8d8d', { s: false }); }
  function orbit(r, c) { return '<ellipse cx="165" cy="100" rx="' + r + '" ry="' + r1(r * 0.62) + '" fill="none" stroke="' + c + '" stroke-width="0.8"/>'; }
  var figBelt = svg('0 0 330 200',
    rect(0, 0, 330, 200, '#0b1530', { s: false, rx: 8 }) + orbit(22, '#8899bb') + orbit(34, '#8899bb') + orbit(46, '#4fa3ff') + orbit(60, '#ff7043') + orbit(110, '#e0b070') + belt +
    circ(165, 100, 9, '#ffd54f', { s: false }) + circ(119, 100, 3, '#4fa3ff', { s: false }) + circ(225, 100, 2.6, '#ff7043', { s: false }) + circ(275, 100, 7, '#e0b070', { s: false }) +
    t(165, 84, 'Sun', 'Mặt Trời', { c: '#fff', s: 9 }) + ln(117, 102, 34, 136, { c: '#4fa3ff', w: 0.6 }) + t(8, 146, 'Earth', 'Trái Đất', { a: 'start', c: '#4fa3ff', s: 9 }) +
    ln(227, 102, 300, 160, { c: '#ff7043', w: 0.6 }) + t(322, 172, 'Mars', 'Sao Hoả', { a: 'end', c: '#ff7043', s: 9 }) + t(286, 98, 'Jupiter', 'Sao Mộc', { a: 'start', c: '#e0b070', s: 8 }) +
    t(8, 18, 'asteroid belt', 'vành đai tiểu hành tinh', { a: 'start', c: '#fff', w: 1 }) + ln(60, 22, 124, 56, { c: '#fff', w: 0.6 }) +
    t(165, 194, 'not to scale', 'không theo tỉ lệ', { c: '#aab', s: 8 }));

  var figRocks = svg('0 0 330 140',
    circ(60, 66, 44, '#b9b9b9', { s: '#666' }) + circ(44, 50, 7, '#9a9a9a', { s: false }) + circ(74, 84, 9, '#9a9a9a', { s: false }) + circ(70, 44, 5, '#9a9a9a', { s: false }) + circ(40, 86, 4, '#9a9a9a', { s: false }) +
    t(60, 124, 'Ceres: round, 975 km', 'Ceres: tròn, 975 km', { s: 9 }) + t(60, 136, 'covered in craters', 'phủ đầy hố va chạm', { s: 9 }) +
    path('M150 62 C152 40 196 36 204 50 C214 66 204 88 182 90 C160 94 148 80 150 62 Z', { f: '#a9a9a9' }) + t(178, 124, 'most asteroids:', 'đa số tiểu hành tinh:', { s: 9 }) + t(178, 136, 'potato-shaped', 'hình củ khoai tây', { s: 9 }) +
    path('M248 70 C248 52 272 48 282 58 C292 50 314 56 312 72 C310 88 290 90 282 82 C272 94 248 88 248 70 Z', { f: '#9c9c9c' }) + ln(282, 58, 282, 82, { w: 0.6, d: '2 2' }) +
    t(280, 124, 'Itokawa: about 530 m', 'Itokawa: dài khoảng 530 m', { s: 9 }) + t(280, 136, 'long, 250 m wide', 'rộng 250 m', { s: 9 }) + t(280, 40, 'lumps of rock', 'các khối đá', { s: 9 }));

  var figEarthImpacts = svg('0 0 330 140',
    circ(90, 70, 46, '#4fa3ff', { s: '#1d5c99' }) + path('M64 52 C78 40 98 48 92 62 C86 74 70 70 64 52 Z M96 84 C108 76 122 86 112 100 C102 108 92 96 96 84 Z', { f: '#5fb36b', c: '#3b7d44', w: 0.6 }) +
    circ(90, 70, 56, 'none', { s: '#9fd3ff', sw: 1 }) + t(90, 136, 'Earth', 'Trái Đất', { s: 9 }) +
    path('M300 20 Q220 30 150 60', { c: '#888', d: '4 3' }) + circ(300, 20, 5, '#8d8d8d', { s: false }) +
    ray(250, 30, 196, 50, '#c0392b', 1, 1.2) + t(320, 70, 'orbit passes close to Earth', 'quỹ đạo đi gần Trái Đất', { a: 'end', s: 9 }) +
    t(320, 84, 'Earth pulls with strong gravity', 'Trái Đất hút bằng lực hấp dẫn mạnh', { a: 'end', s: 9 }) +
    circ(150, 100, 2, '#c0392b', { s: false }) + circ(156, 96, 1.5, '#c0392b', { s: false }) + circ(147, 108, 1.4, '#c0392b', { s: false }) +
    t(166, 112, 'small ones break up in the atmosphere', 'tiểu hành tinh nhỏ vỡ ra trong khí quyển', { a: 'start', s: 9 }));

  var trees = '';
  for (var tN = 0; tN < 36; tN++) { var ta = tN * 10, tp = pt(110, 76, 34 + (tN % 3) * 12, ta), tq = pt(110, 76, 44 + (tN % 3) * 12, ta); trees += ln(tp[0], tp[1], tq[0], tq[1], { c: '#3b7d44', w: 2 }); }
  var figTunguska = svgL('0 0 330 160',
    rect(0, 0, 330, 160, '#eef5e8', { s: false, rx: 8 }) + trees + circ(110, 76, 6, '#f39c12', { s: '#c0392b' }) +
    t(230, 40, 'centre: explosion 5–10 km', 'tâm: vụ nổ ở độ cao 5–10 km', { s: 9 }) + t(230, 52, 'above the ground', 'trên mặt đất', { s: 9 }) + ln(178, 46, 118, 72, { w: 0.6 }) +
    t(230, 96, 'fallen trees all point', 'cây đổ đều hướng', { s: 9 }) + t(230, 108, 'outwards from the centre', 'ra ngoài từ tâm', { s: 9 }) +
    t(230, 136, 'trees flattened over 2000 km²', 'cây đổ trên 2000 km²', { s: 9 }) + t(110, 154, 'seen from above', 'nhìn từ trên xuống', { s: 8 }));

  (window.GAME_PAGE = window.GAME_PAGE || []).push({
    book: "s8", unit: 6,
    sections: {
      // ======================= 6.1 Reflection =======================
      "6.1": {
        defs: {
          "reflection": { en: "light bouncing back off a surface, such as a mirror", vi: "ánh sáng bị hắt trở lại khi gặp một bề mặt, như mặt gương" },
          "plane mirror": { en: "a mirror with a flat surface", vi: "gương có mặt phẳng" },
          "rays": { en: "the straight lines that light travels along", vi: "các đường thẳng mà ánh sáng truyền theo" },
          "incident ray": { en: "the ray of light that arrives at a surface", vi: "tia sáng đi đến một bề mặt" },
          "perpendicular": { en: "at right angles (90°) to something", vi: "tạo góc vuông (90°) với một vật" },
          "normal": { en: "a line drawn perpendicular to a surface where the ray meets it", vi: "đường vẽ vuông góc với bề mặt tại chỗ tia sáng gặp bề mặt" },
          "ray diagram": { en: "a drawing that shows the path of light rays", vi: "hình vẽ cho thấy đường đi của các tia sáng" },
          "law of reflection": { en: "the angle of reflection is always equal to the angle of incidence", vi: "góc phản xạ luôn bằng góc tới" },
          "protractor": { en: "a tool for measuring and drawing angles", vi: "dụng cụ để đo và vẽ góc" },
          "set square": { en: "a triangle-shaped tool with a right angle, used to draw perpendicular lines", vi: "dụng cụ hình tam giác có một góc vuông, dùng để vẽ đường vuông góc" },
          "angle of incidence": { en: "the angle between the incident ray and the normal (i)", vi: "góc giữa tia tới và pháp tuyến (i)" },
          "angle of reflection": { en: "the angle between the reflected ray and the normal (r)", vi: "góc giữa tia phản xạ và pháp tuyến (r)" }
        },
        blocks: [
          { h: { en: "Getting started", vi: "Khởi động" } },
          { pts: [
            { en: "In groups: does light travel in straight lines or along curved paths?", vi: "Theo nhóm: ánh sáng truyền theo đường thẳng hay đường cong?" },
            { en: "What evidence can you give for your answer?", vi: "Em có bằng chứng nào cho câu trả lời đó?" }
          ], ideas: [0] },

          { h: { en: "Reflection", vi: "Sự phản xạ" } },
          { key: { en: "Light travels in straight **rays**; a mirror sends them back by **reflection**.", vi: "Ánh sáng truyền theo các **tia sáng (rays)** thẳng; gương hắt chúng trở lại nhờ **sự phản xạ (reflection)**." }, ideas: [0, 1] },
          { pts: [
            { en: "Most mirrors we use are **plane mirrors**: 'plane' means the surface is ==flat==.", vi: "Phần lớn gương ta dùng là **gương phẳng (plane mirrors)**: 'plane' nghĩa là mặt gương ==phẳng==." },
            { en: "A curved surface, like the back of a spoon, gives a distorted reflection of your face.", vi: "Một mặt cong, như lưng chiếc thìa, cho ảnh khuôn mặt em bị méo." },
            { en: "A ray arriving at a surface such as a mirror is the **incident ray**.", vi: "Tia sáng đi đến một bề mặt như mặt gương là **tia tới (incident ray)**." }
          ], ideas: [0, 1] },
          { pts: [
            { en: "We do not measure the angle of a ray from the mirror itself.", vi: "Ta không đo góc của tia sáng từ chính mặt gương." },
            { en: "We measure it from the **normal**: a line **perpendicular** (at 90°) to the mirror.", vi: "Ta đo từ **pháp tuyến (normal)**: đường **vuông góc (perpendicular)** (90°) với gương." },
            { en: "In maths and physics, 'normal' means ==at right angles to== something.", vi: "Trong toán và vật lí, 'normal' nghĩa là ==vuông góc với== một vật." }
          ], ideas: [2] },
          { pts: [
            { en: "A **ray diagram** shows what happens to light rays when they reflect.", vi: "**Sơ đồ tia sáng (ray diagram)** cho thấy điều xảy ra với tia sáng khi phản xạ." },
            { en: "Every ray diagram must obey the **law of reflection**: ==the angle of reflection equals the angle of incidence==.", vi: "Mọi sơ đồ tia phải tuân theo **định luật phản xạ (law of reflection)**: ==góc phản xạ bằng góc tới==." },
            { en: "In science, a law is a rule that always applies.", vi: "Trong khoa học, định luật là quy luật luôn luôn đúng." }
          ], ideas: [3] },
          { fig: { svg: figReflect, caption: { en: "The law of reflection: both angles are measured from the normal", vi: "Định luật phản xạ: cả hai góc đều đo từ pháp tuyến" } } },
          { pts: [
            { en: "Mirrors let us see what is behind us, for example from a car.", vi: "Gương giúp ta thấy những gì phía sau, ví dụ khi ngồi trong ô tô." },
            { en: "Sunlight reflects off a cyclist; that light is the incident ray on the car mirror.", vi: "Ánh sáng Mặt Trời phản xạ từ người đi xe đạp; ánh sáng ấy là tia tới trên gương xe." },
            { en: "The reflected ray goes from the mirror ==into the driver's eye==.", vi: "Tia phản xạ đi từ gương ==vào mắt người lái xe==." }
          ], ideas: [4] },
          { fig: { svg: figCar, caption: { en: "The driver sees the cyclist in the mirror", vi: "Người lái thấy người đi xe đạp trong gương" } } },

          { h: { en: "Drawing ray diagrams", vi: "Vẽ sơ đồ tia sáng" } },
          { key: { en: "Use a ruler, and put an ==arrowhead== on every ray to show its direction.", vi: "Dùng thước kẻ, và vẽ ==mũi tên== trên mỗi tia để chỉ hướng." }, ideas: [5] },
          { pts: [
            { en: "1 Draw the mirror and the incident ray (sometimes they are drawn for you).", vi: "1 Vẽ gương và tia tới (đôi khi đề bài vẽ sẵn)." },
            { en: "2 With a ruler, extend the incident ray until it meets the mirror.", vi: "2 Dùng thước kéo dài tia tới đến khi gặp gương." },
            { en: "3 With a **protractor** or **set square**, draw the normal where the ray meets the mirror.", vi: "3 Dùng **thước đo góc (protractor)** hoặc **ê ke (set square)** vẽ pháp tuyến tại chỗ tia gặp gương." },
            { en: "Draw the normal as a ==dashed line== so nobody mistakes it for a ray.", vi: "Vẽ pháp tuyến bằng ==nét đứt== để không ai nhầm nó với tia sáng." }
          ], ideas: [5] },
          { fig: { svg: figDrawSteps, wide: true, caption: { en: "Steps 1–4 of a ray diagram", vi: "Các bước 1–4 vẽ sơ đồ tia" } } },
          { pts: [
            { en: "4 Measure the angle between the incident ray and the normal: the **angle of incidence**, i.", vi: "4 Đo góc giữa tia tới và pháp tuyến: **góc tới (angle of incidence)**, kí hiệu i." },
            { en: "5 On the other side of the normal, mark the same angle: the **angle of reflection**, r.", vi: "5 Ở phía bên kia pháp tuyến, đo một góc bằng thế: **góc phản xạ (angle of reflection)**, kí hiệu r." },
            { en: "Draw the reflected ray leaving the mirror at that angle, with its own arrowhead.", vi: "Vẽ tia phản xạ đi ra khỏi gương theo góc đó, có mũi tên riêng." }
          ], ideas: [6] },
          { q: [
            { en: "A diagram shows four angles A, B, C and D at a mirror. Which letter is the angle of reflection?", vi: "Một hình có bốn góc A, B, C, D ở gương. Chữ nào là góc phản xạ?" },
            { en: "Copy a ray diagram: extend the incident ray, draw the normal, measure i and draw the reflected ray.", vi: "Chép sơ đồ: kéo dài tia tới, vẽ pháp tuyến, đo i và vẽ tia phản xạ." },
            { en: "Sofia sees a candle in a mirror. Draw and label the rays, the normal and both angles.", vi: "Sofia nhìn ngọn nến trong gương. Vẽ và ghi tên các tia, pháp tuyến và hai góc." },
            { en: "Marcus's pencil has rolled under his bed. Add a mirror and a reflected ray so he can see it.", vi: "Bút chì của Marcus lăn vào gầm giường. Thêm gương và tia phản xạ để bạn ấy nhìn thấy bút." }
          ] },
          { pts: [
            { en: "This unit's questions also practise ray diagrams with a candle, a bed and a wall.", vi: "Các câu hỏi của bài còn luyện vẽ sơ đồ tia với ngọn nến, cái giường và bức tường." }
          ], ideas: [7] },

          { h: { en: "Activity: Mirrors and reflections", vi: "Hoạt động: Gương và sự phản xạ" } },
          { pts: [
            { en: "In pairs, list places where mirrors are used and say why a mirror is used in each.", vi: "Theo cặp, liệt kê nơi dùng gương và nói vì sao dùng gương ở đó." },
            { en: "Some surfaces that are ==not mirrors== also show reflections. List some.", vi: "Một số bề mặt ==không phải gương== cũng cho thấy ảnh phản xạ. Hãy liệt kê." },
            { en: "What do these surfaces have in common?", vi: "Các bề mặt đó có điểm gì chung?" }
          ], ideas: [8] },

          { h: { en: "Think like a scientist: Measuring angles of incidence and reflection", vi: "Tư duy khoa học: Đo góc tới và góc phản xạ" } },
          { key: { en: "Use a ray box, a plane mirror and white paper to test the law of reflection.", vi: "Dùng hộp chiếu tia, gương phẳng và giấy trắng để kiểm tra định luật phản xạ." }, ideas: [9] },
          { pts: [
            { en: "Work in pairs or threes, in a room made as dark as possible.", vi: "Làm theo cặp hoặc nhóm ba, trong phòng càng tối càng tốt." },
            { en: "Stand the mirror upright at one side of the paper (modelling clay holds it) and mark its front with a pencil.", vi: "Dựng gương thẳng đứng ở một cạnh tờ giấy (đất nặn giữ gương) và đánh dấu mặt trước bằng bút chì." },
            { en: "Draw a normal with the protractor, then aim the ray at the point where the normal meets the mirror.", vi: "Dùng thước đo góc vẽ pháp tuyến, rồi chiếu tia sáng vào điểm pháp tuyến gặp gương." },
            { en: "Mark both rays with pencil crosses, switch off, remove the mirror and join the marks.", vi: "Đánh dấu cả hai tia bằng dấu chéo bút chì, tắt hộp chiếu, bỏ gương và nối các dấu." },
            { en: "Measure i and r. Repeat for ==at least four more== angles of incidence, on fresh paper each time.", vi: "Đo i và r. Lặp lại với ==ít nhất bốn góc tới nữa==, mỗi lần dùng chỗ giấy mới." }
          ], ideas: [9] },
          { fig: { svg: figSetup61, caption: { en: "The set-up seen from above", vi: "Bố trí thí nghiệm nhìn từ trên xuống" } } },
          { q: [
            { en: "Record your results in a two-column table (angle of incidence, angle of reflection) with units.", vi: "Ghi kết quả vào bảng hai cột (góc tới, góc phản xạ) có đơn vị." },
            { en: "Name the independent and the dependent variable.", vi: "Nêu biến độc lập và biến phụ thuộc." },
            { en: "Plot a graph (independent variable across the bottom) with a straight line of best fit, and describe the pattern.", vi: "Vẽ đồ thị (biến độc lập ở trục ngang) với đường thẳng phù hợp nhất, rồi mô tả quy luật." },
            { en: "What was hard to do accurately? How could you make it more accurate?", vi: "Điều gì khó làm chính xác? Làm sao để chính xác hơn?" }
          ] },
          { pts: [
            { en: "Self-assessment: score 1 to 5 for 'I can recall the law', 'I can draw ray diagrams', 'the experiment helped me'.", vi: "Tự đánh giá: chấm 1 đến 5 cho 'nhớ định luật', 'vẽ được sơ đồ tia', 'thí nghiệm giúp em hiểu'." }
          ], ideas: [10] }
        ]
      },

      // ======================= 6.2 Refraction =======================
      "6.2": {
        defs: {
          "distorted": { en: "changed in some way from the original", vi: "bị thay đổi theo một cách nào đó so với ban đầu" },
          "refraction": { en: "the change in direction of light when it passes from one medium to another, because its speed changes", vi: "sự đổi hướng của ánh sáng khi đi từ môi trường này sang môi trường khác, do tốc độ thay đổi" },
          "medium": { en: "a material that light passes through, such as air, water or glass", vi: "chất mà ánh sáng truyền qua, như không khí, nước hay thuỷ tinh" },
          "towards the normal": { en: "bent so the ray is closer to the normal than if it had gone straight on", vi: "bị lệch nên tia gần pháp tuyến hơn so với khi đi thẳng" },
          "bent": { en: "changed in direction", vi: "bị đổi hướng" },
          "angle of refraction": { en: "the angle between the refracted ray and the normal", vi: "góc giữa tia khúc xạ và pháp tuyến" },
          "away from the normal": { en: "bent so the ray is further from the normal than if it had gone straight on", vi: "bị lệch nên tia xa pháp tuyến hơn so với khi đi thẳng" },
          "lenses": { en: "curved pieces of glass (or plastic) made to refract light in a known way", vi: "những miếng thuỷ tinh (hoặc nhựa) cong, được làm để khúc xạ ánh sáng theo cách đã biết" }
        },
        blocks: [
          { h: { en: "Getting started", vi: "Khởi động" } },
          { pts: [
            { en: "List as many transparent materials as you can: solids, liquids and gases.", vi: "Kể càng nhiều vật liệu trong suốt càng tốt: chất rắn, lỏng và khí." },
            { en: "Why can you not see clearly through a glass of water?", vi: "Vì sao nhìn qua cốc nước em không thấy rõ?" }
          ], ideas: [0] },

          { h: { en: "Refraction", vi: "Sự khúc xạ" } },
          { key: { en: "Light changes speed between materials, and that can change its direction: **refraction**.", vi: "Ánh sáng đổi tốc độ khi đi qua các chất khác nhau, và có thể đổi hướng: **sự khúc xạ (refraction)**." }, ideas: [0, 3] },
          { pts: [
            { en: "Through a glass of water or a wet window, things behind look **distorted**: changed from how they really are.", vi: "Qua cốc nước hay cửa kính ướt, vật phía sau trông **bị méo (distorted)**: khác với thực tế." },
            { en: "The material light passes through is a **medium**. Air, glass and water are all media.", vi: "Chất mà ánh sáng truyền qua là **môi trường (medium)**. Không khí, thuỷ tinh và nước đều là môi trường." }
          ], ideas: [0, 1] },
          { pts: [
            { en: "Light is very fast: ==300 000 km/s in air==.", vi: "Ánh sáng rất nhanh: ==300 000 km/s trong không khí==." },
            { en: "It is slower in water (225 000 km/s) and slower still in glass (200 000 km/s).", vi: "Nó chậm hơn trong nước (225 000 km/s) và còn chậm hơn trong thuỷ tinh (200 000 km/s)." }
          ], ideas: [2] },
          { fig: { svg: figSpeed, caption: { en: "The speed of light in three media (the book's table)", vi: "Tốc độ ánh sáng trong ba môi trường (bảng của sách)" } } },
          { pts: [
            { en: "Picture yourself on roller skates moving steadily on a hard floor, when one skate rolls onto grass.", vi: "Hãy tưởng tượng em đi giày patin đều đều trên sàn cứng, thì một chiếc lăn sang bãi cỏ." },
            { en: "That skate slows down first, so you ==turn==. A ray entering glass or water turns the same way.", vi: "Chiếc giày đó chậm lại trước nên em ==bị rẽ hướng==. Tia sáng vào thuỷ tinh hay nước cũng rẽ như thế." },
            { en: "Refraction = light changing direction as it goes from one medium into another, ==because its speed changes==.", vi: "Khúc xạ = ánh sáng đổi hướng khi đi từ môi trường này sang môi trường khác, ==do tốc độ thay đổi==." }
          ], ideas: [3] },
          { fig: { svg: figSkates, caption: { en: "One side slows first, so the direction changes", vi: "Một bên chậm lại trước nên hướng đi thay đổi" } } },

          { h: { en: "Light passing from air into water or glass", vi: "Ánh sáng đi từ không khí vào nước hoặc thuỷ tinh" } },
          { key: { en: "Into glass or water, light slows and is **bent** ==towards the normal==.", vi: "Vào thuỷ tinh hay nước, ánh sáng chậm lại và **bị lệch (bent)** ==lại gần pháp tuyến==." }, ideas: [4] },
          { pts: [
            { en: "Bent **towards the normal**: the refracted ray is nearer the normal than if it had carried straight on.", vi: "Lệch **lại gần pháp tuyến (towards the normal)**: tia khúc xạ gần pháp tuyến hơn so với khi đi thẳng." },
            { en: "So the angle of incidence is bigger than the **angle of refraction**. Both are measured from the normal.", vi: "Vậy góc tới lớn hơn **góc khúc xạ (angle of refraction)**. Cả hai đều đo từ pháp tuyến." }
          ], ideas: [4] },
          { fig: { svg: figInto, caption: { en: "Air into glass or water: bent towards the normal", vi: "Từ không khí vào thuỷ tinh hoặc nước: lệch lại gần pháp tuyến" } } },

          { h: { en: "Light passing from water or glass into air", vi: "Ánh sáng đi từ nước hoặc thuỷ tinh ra không khí" } },
          { key: { en: "Out into air, light speeds up and bends ==away from the normal==.", vi: "Ra không khí, ánh sáng nhanh lên và lệch ==ra xa pháp tuyến==." }, ideas: [5] },
          { pts: [
            { en: "Bent **away from the normal**: the refracted ray is further from the normal than if it had gone straight on.", vi: "Lệch **ra xa pháp tuyến (away from the normal)**: tia khúc xạ xa pháp tuyến hơn so với khi đi thẳng." },
            { en: "Now the angle of refraction is bigger than the angle of incidence. Both are still measured from the normal.", vi: "Lúc này góc khúc xạ lớn hơn góc tới. Cả hai vẫn đo từ pháp tuyến." }
          ], ideas: [5] },
          { fig: { svg: figOut, caption: { en: "Glass or water into air: bent away from the normal", vi: "Từ thuỷ tinh hoặc nước ra không khí: lệch ra xa pháp tuyến" } } },

          { h: { en: "Refraction in everyday life", vi: "Khúc xạ trong đời sống" } },
          { pts: [
            { en: "Refraction can be a nuisance: every raindrop on a window bends light in ==its own direction==, so it is hard to see.", vi: "Khúc xạ có thể gây phiền: mỗi giọt mưa trên kính bẻ ánh sáng theo ==một hướng riêng==, nên khó nhìn." },
            { en: "Windscreen wipers clear the drops; then the glass refracts all the light the same way and you see clearly.", vi: "Cần gạt nước gạt các giọt đi; khi đó tấm kính khúc xạ mọi tia theo cùng một cách và em nhìn rõ." }
          ], ideas: [6] },
          { pts: [
            { en: "Refraction is also useful: **lenses** in our eyes, in cameras and in glasses refract light.", vi: "Khúc xạ cũng có ích: **thấu kính (lenses)** trong mắt, máy ảnh và kính đeo khúc xạ ánh sáng." },
            { en: "A lens is a ==curved piece of glass== designed to refract light in a known way.", vi: "Thấu kính là ==một miếng thuỷ tinh cong== được thiết kế để khúc xạ ánh sáng theo cách đã biết." },
            { en: "A phone camera has a lens; different glasses refract light differently to help people see clearly.", vi: "Camera điện thoại có thấu kính; mỗi loại kính đeo khúc xạ khác nhau để giúp người đeo nhìn rõ." }
          ], ideas: [7] },
          { fig: { svg: figLens, caption: { en: "A lens refracts light in a known way", vi: "Thấu kính khúc xạ ánh sáng theo cách đã biết" } } },
          { q: [
            { en: "Fill in 'faster' or 'slower': light in water compared with air; light in air compared with glass.", vi: "Điền 'nhanh hơn' hoặc 'chậm hơn': ánh sáng trong nước so với không khí; trong không khí so với thuỷ tinh." },
            { en: "Complete the definition: refraction happens when light … direction because of a change in … .", vi: "Hoàn thành định nghĩa: khúc xạ xảy ra khi ánh sáng … hướng do thay đổi … ." },
            { en: "A ray in air meets glass. Draw what happens, with the normal, both angles and the refracted ray.", vi: "Một tia trong không khí gặp thuỷ tinh. Vẽ điều xảy ra, có pháp tuyến, hai góc và tia khúc xạ." },
            { en: "A ray in water reaches the air. Draw what happens, with the normal, both angles and the refracted ray.", vi: "Một tia trong nước đi ra không khí. Vẽ điều xảy ra, có pháp tuyến, hai góc và tia khúc xạ." }
          ] },

          { h: { en: "Activity: Refraction effects", vi: "Hoạt động: Các hiệu ứng khúc xạ" } },
          { pts: [
            { en: "The appearing coin: put a coin in an opaque cup and stand where the rim just hides it.", vi: "Đồng xu hiện ra: đặt đồng xu trong cốc không trong suốt, đứng ở chỗ thành cốc vừa che khuất nó." },
            { en: "Gently pour in water until the cup is almost full: ==the coin comes into view==. Explain it with a ray diagram.", vi: "Nhẹ nhàng rót nước gần đầy cốc: ==đồng xu hiện ra==. Giải thích bằng sơ đồ tia." },
            { en: "Broken pencil: lean a pencil in a glass three-quarters full of water and look from the side.", vi: "Bút chì gãy: đặt nghiêng bút chì trong cốc nước đầy ba phần tư và nhìn từ bên cạnh." },
            { en: "Water and oil: half-fill with water, pour cooking oil on top. How does the pencil look? What about the speed of light in each?", vi: "Nước và dầu: rót nửa cốc nước, thêm dầu ăn lên trên. Bút chì trông thế nào? Tốc độ ánh sáng trong mỗi chất ra sao?" }
          ], ideas: [8] },
          { fig: { svg: figCoin, caption: { en: "The appearing coin and the 'broken' pencil", vi: "Đồng xu hiện ra và bút chì 'gãy'" } } },

          { h: { en: "Think like a scientist: Drawing accurate ray diagrams", vi: "Tư duy khoa học: Vẽ sơ đồ tia chính xác" } },
          { pts: [
            { en: "Groups of three or four, room dark. Draw around a rectangular glass block on a large sheet of paper.", vi: "Nhóm 3–4 người, phòng tối. Vẽ viền khối thuỷ tinh hình hộp chữ nhật trên tờ giấy lớn." },
            { en: "Shine the ray at an angle to the block. Mark it about 5 cm away and where it enters the block.", vi: "Chiếu tia sáng xiên vào khối. Đánh dấu tia cách khối khoảng 5 cm và tại chỗ tia đi vào khối." },
            { en: "Mark the ray leaving the other side in the same way, then switch off and lift the block.", vi: "Đánh dấu tia ló ra ở mặt bên kia cũng như vậy, rồi tắt hộp chiếu và nhấc khối ra." },
            { en: "Join the marks, draw normals at both surfaces and measure the angles at each one.", vi: "Nối các dấu, vẽ pháp tuyến ở cả hai mặt và đo các góc ở mỗi mặt." },
            { en: "Repeat with other angles on new paper, ==including an angle of incidence of zero==.", vi: "Lặp lại với các góc khác trên giấy mới, ==kể cả góc tới bằng không==." }
          ], ideas: [9] },
          { fig: { svg: figBlock, caption: { en: "The set-up seen from above", vi: "Bố trí thí nghiệm nhìn từ trên xuống" } } },
          { q: [
            { en: "What do you notice about the pair of angles at each surface?", vi: "Em nhận thấy gì về cặp góc ở mỗi mặt?" },
            { en: "For the surface where light enters the glass, plot angle of refraction against angle of incidence and describe the trend.", vi: "Với mặt ánh sáng đi vào thuỷ tinh, vẽ đồ thị góc khúc xạ theo góc tới và mô tả xu hướng." },
            { en: "What do you see when the angle of incidence is zero?", vi: "Em thấy gì khi góc tới bằng không?" }
          ] },
          { pts: [
            { en: "Self-assessment: what was your job in the group? Did everyone have a role? Could you lead next time?", vi: "Tự đánh giá: em làm gì trong nhóm? Mọi người đều có vai trò chứ? Lần sau em có thể dẫn dắt không?" }
          ], ideas: [10] },

          { h: { en: "Project: Investigating refraction", vi: "Dự án: Tìm hiểu sự khúc xạ" } },
          { pts: [
            { en: "Dissolve sugar or salt fully in water, then pour the clear solution slowly into clear water and look from the side.", vi: "Hoà tan hết đường hoặc muối trong nước, rồi rót từ từ dung dịch trong suốt vào nước trong và nhìn từ bên cạnh." },
            { en: "Both liquids are transparent, yet you can see them: ==that is refraction==.", vi: "Cả hai chất lỏng đều trong suốt nhưng em vẫn thấy chúng: ==đó là nhờ khúc xạ==." },
            { en: "Use the ray-diagram method above with flat-sided containers: does dissolving or concentration change the refraction?", vi: "Dùng cách vẽ sơ đồ tia ở trên với bình thành phẳng: hoà tan chất hay nồng độ có làm khúc xạ thay đổi không?" },
            { en: "Safety: keep all liquids away from the ray box and the power supply.", vi: "An toàn: giữ mọi chất lỏng xa hộp chiếu tia và nguồn điện." }
          ], ideas: [11] }
        ]
      },

      // ======================= 6.3 Making rainbows =======================
      "6.3": {
        defs: {
          "spectrum": { en: "the range of colours that make up white light, merging into each other", vi: "dải các màu tạo nên ánh sáng trắng, chuyển dần sang nhau" },
          "dispersion": { en: "splitting white light into its different colours", vi: "sự tách ánh sáng trắng thành các màu khác nhau" },
          "triangular": { en: "in the shape of a triangle", vi: "có hình tam giác" },
          "prism": { en: "a solid block of glass; a triangular prism splits white light into colours", vi: "một khối thuỷ tinh đặc; lăng kính tam giác tách ánh sáng trắng thành các màu" }
        },
        blocks: [
          { h: { en: "Getting started", vi: "Khởi động" } },
          { pts: [
            { en: "Do you ever see a rainbow at night? Must the Sun be shining? Must there be rain?", vi: "Em có bao giờ thấy cầu vồng ban đêm? Có cần Mặt Trời chiếu sáng không? Có cần mưa không?" },
            { en: "Which colours can you see in a rainbow?", vi: "Em thấy những màu nào trong cầu vồng?" }
          ], ideas: [0] },

          { h: { en: "Newton's discovery about light", vi: "Khám phá của Newton về ánh sáng" } },
          { key: { en: "In ==1666== Isaac Newton showed that white light can be split into colours.", vi: "Năm ==1666==, Isaac Newton chứng tỏ ánh sáng trắng có thể tách thành các màu." }, ideas: [0] },
          { pts: [
            { en: "We usually link Newton with forces, but he made many other discoveries.", vi: "Ta thường gắn Newton với lực, nhưng ông còn nhiều khám phá khác." },
            { en: "Sunlight came through a hole, passed through a triangle-shaped glass block and made colours on a screen.", vi: "Ánh sáng Mặt Trời đi qua một lỗ, qua một khối thuỷ tinh hình tam giác và tạo ra các màu trên màn." },
            { en: "Those colours on the screen are the colours that ==make up white light==.", vi: "Các màu trên màn chính là các màu ==tạo nên ánh sáng trắng==." }
          ], ideas: [0] },
          { fig: { svg: figNewton, caption: { en: "Newton's experiment, redrawn", vi: "Thí nghiệm của Newton (vẽ lại)" } } },

          { h: { en: "The spectrum", vi: "Quang phổ" } },
          { pts: [
            { en: "The range of colours in white light is a **spectrum**. The colours ==merge into one another==, with no sharp edges.", vi: "Dải màu trong ánh sáng trắng là **quang phổ (spectrum)**. Các màu ==chuyển dần sang nhau==, không có ranh giới rõ." }
          ], ideas: [1] },
          { pts: [
            { en: "Newton may first have seen five or six colours; most people now agree on seven.", vi: "Có thể lúc đầu Newton chỉ thấy năm hoặc sáu màu; nay đa số đồng ý có bảy màu." },
            { en: "In order: red, orange, yellow, green, blue, indigo, violet.", vi: "Theo thứ tự: đỏ, cam, vàng, lục, lam, chàm, tím." },
            { en: "Remember them with an invented name: ==ROY G BIV==.", vi: "Nhớ bằng một tên tưởng tượng: ==ROY G BIV==." }
          ], ideas: [2] },
          { fig: { svg: figSpectrum, wide: true, caption: { en: "The seven colours of the spectrum", vi: "Bảy màu của quang phổ" } } },

          { h: { en: "Dispersion", vi: "Sự tán sắc" } },
          { key: { en: "**Dispersion** happens because each colour is refracted through a ==slightly different angle==.", vi: "**Sự tán sắc (dispersion)** xảy ra vì mỗi màu bị khúc xạ qua ==một góc hơi khác nhau==." }, ideas: [3] },
          { pts: [
            { en: "Dispersion means splitting light into its colours.", vi: "Tán sắc nghĩa là tách ánh sáng thành các màu." },
            { en: "A **triangular** **prism** shows it: 'triangular' means triangle-shaped; a prism is a solid block like Newton's.", vi: "**Lăng kính (prism)** **tam giác (triangular)** cho thấy điều đó: lăng kính là một khối đặc như khối của Newton." },
            { en: "White light passing through is refracted: ==violet through the largest angle, red through the smallest==.", vi: "Ánh sáng trắng đi qua bị khúc xạ: ==tím lệch góc lớn nhất, đỏ lệch góc nhỏ nhất==." }
          ], ideas: [3, 4] },
          { fig: { svg: figPrism, caption: { en: "A triangular prism disperses white light", vi: "Lăng kính tam giác tán sắc ánh sáng trắng" } } },

          { h: { en: "Rainbows", vi: "Cầu vồng" } },
          { key: { en: "Drops of water in the air disperse sunlight and also ==reflect it inside them==.", vi: "Các giọt nước trong không khí tán sắc ánh sáng Mặt Trời và còn ==phản xạ nó bên trong giọt==." }, ideas: [5] },
          { pts: [
            { en: "To see a rainbow, the Sun must be shining, to give bright light.", vi: "Để thấy cầu vồng, Mặt Trời phải chiếu sáng để có ánh sáng mạnh." },
            { en: "There must be rain or tiny water drops in the air to disperse the light.", vi: "Phải có mưa hoặc những giọt nước nhỏ trong không khí để tán sắc ánh sáng." },
            { en: "The Sun must be ==behind you==, because the drops send the light back from inside them.", vi: "Mặt Trời phải ở ==sau lưng em==, vì các giọt nước hắt ánh sáng trở lại từ bên trong." },
            { en: "Spray from a hosepipe can make a rainbow too, when the Sun shines from behind the camera.", vi: "Tia nước từ vòi tưới cũng tạo được cầu vồng khi Mặt Trời chiếu từ phía sau máy ảnh." }
          ], ideas: [5] },
          { fig: { svg: figRainbow, caption: { en: "Sun behind you, rain in front of you", vi: "Mặt Trời sau lưng, mưa trước mặt" } } },
          { q: [
            { en: "What is the name for splitting white light into colours: refraction, dispersion, reflection or conduction?", vi: "Tên của việc tách ánh sáng trắng thành các màu: khúc xạ, tán sắc, phản xạ hay dẫn nhiệt?" },
            { en: "Which glass block separates white light: a cylinder, a square, a triangular or a hexagonal prism?", vi: "Khối thuỷ tinh nào tách ánh sáng trắng: hình trụ, lăng kính vuông, tam giác hay lục giác?" },
            { en: "On a screen marked A, B, C: where is red, which colour bends least, and what is the range called?", vi: "Trên màn có A, B, C: đỏ ở đâu, màu nào lệch ít nhất, và dải màu gọi là gì?" },
            { en: "Why are water drops needed to see a rainbow?", vi: "Vì sao cần giọt nước mới thấy được cầu vồng?" },
            { en: "Some people see indigo and violet as one colour. How many colours will they count?", vi: "Có người thấy chàm và tím là một màu. Họ sẽ đếm được mấy màu?" }
          ] },
          { pts: [
            { en: "The questions check dispersion, prisms, the spectrum and rainbows.", vi: "Các câu hỏi kiểm tra tán sắc, lăng kính, quang phổ và cầu vồng." }
          ], ideas: [6] },

          { h: { en: "Think like a scientist: Making a rainbow", vi: "Tư duy khoa học: Tạo cầu vồng" } },
          { key: { en: "Safety: ==never put your eye closer than about 1 m== to the prism – the light is very bright.", vi: "An toàn: ==không đưa mắt lại gần lăng kính hơn khoảng 1 m== – ánh sáng rất chói." }, ideas: [7] },
          { pts: [
            { en: "Groups of two or three: ray box and power supply, triangular glass prism, white card as a screen; dark room.", vi: "Nhóm 2–3 người: hộp chiếu tia và nguồn điện, lăng kính tam giác, bìa trắng làm màn; phòng tối." },
            { en: "Part 1: move the ray box and screen until the rainbow colours appear; then move the screen closer, then further away.", vi: "Phần 1: dịch hộp chiếu và màn đến khi thấy các màu cầu vồng; rồi đưa màn lại gần, sau đó ra xa." }
          ], ideas: [7] },
          { fig: { svg: figPrismSetup, caption: { en: "Making a rainbow with a prism", vi: "Tạo cầu vồng bằng lăng kính" } } },
          { q: [
            { en: "How many colours can you see? List them in order, starting from red.", vi: "Em thấy mấy màu? Kể theo thứ tự, bắt đầu từ đỏ." },
            { en: "Which colour is refracted through the smallest angle, and which through the largest?", vi: "Màu nào khúc xạ qua góc nhỏ nhất, màu nào qua góc lớn nhất?" },
            { en: "Describe two changes when the screen moves closer, and two when it moves further away.", vi: "Mô tả hai thay đổi khi màn lại gần, và hai thay đổi khi màn ra xa." }
          ] },
          { pts: [
            { en: "Part 2: remove the screen, stand about 1 m away where it was and look into the rays with one eye.", vi: "Phần 2: bỏ màn, đứng cách khoảng 1 m ở chỗ đặt màn và nhìn vào các tia bằng một mắt." },
            { en: "Move from side to side to see the colours; then repeat from about 2 m.", vi: "Di chuyển sang hai bên để thấy các màu; rồi lặp lại từ khoảng 2 m." },
            { en: "The activity is an analogy for a rainbow: give one strength and one limitation.", vi: "Hoạt động là một phép so sánh với cầu vồng: nêu một điểm mạnh và một hạn chế." },
            { en: "People usually see between 5 and 7 colours. Why might people see different numbers?", vi: "Mỗi người thường thấy từ 5 đến 7 màu. Vì sao số màu mỗi người thấy lại khác nhau?" }
          ], ideas: [8] }
        ]
      },

      // ======================= 6.4 Colours of light =======================
      "6.4": {
        defs: {
          "primary colours": { en: "the three colours of light – red, green and blue – that can make all other colours", vi: "ba màu ánh sáng – đỏ, lục, lam – có thể tạo ra mọi màu khác" },
          "cyan": { en: "the colour made by adding blue light and green light", vi: "màu tạo ra khi cộng ánh sáng lam và ánh sáng lục" },
          "magenta": { en: "the colour made by adding red light and blue light", vi: "màu tạo ra khi cộng ánh sáng đỏ và ánh sáng lam" },
          "coloured filters": { en: "transparent coloured glass or plastic that lets only light of its own colour through", vi: "kính hoặc nhựa màu trong suốt chỉ cho ánh sáng cùng màu với nó đi qua" },
          "transmit": { en: "let light pass through", vi: "cho ánh sáng đi qua" },
          "absorbed": { en: "taken in by a material and not let through or reflected", vi: "bị vật liệu giữ lại, không cho đi qua hay phản xạ" },
          "subtraction": { en: "taking colours away from light, for example with a filter", vi: "bớt đi các màu khỏi ánh sáng, ví dụ bằng tấm lọc" },
          "non-luminous": { en: "does not give out its own light; we see it by the light it reflects", vi: "không tự phát ra ánh sáng; ta thấy nó nhờ ánh sáng nó phản xạ" }
        },
        blocks: [
          { h: { en: "Getting started", vi: "Khởi động" } },
          { pts: [
            { en: "In pairs, list every colour you can see in a photo of flowers. Compare your number with other pairs.", vi: "Theo cặp, liệt kê mọi màu em thấy trong ảnh bó hoa. So sánh số màu với các cặp khác." }
          ], ideas: [0] },

          { h: { en: "Primary colours", vi: "Màu cơ bản" } },
          { key: { en: "The **primary colours** of light are ==red, green and blue==.", vi: "Các **màu cơ bản (primary colours)** của ánh sáng là ==đỏ, lục, lam==." }, ideas: [0] },
          { pts: [
            { en: "White light holds seven colours, the colours of the rainbow.", vi: "Ánh sáng trắng có bảy màu, các màu của cầu vồng." },
            { en: "But all colours of light can be made from just three; these three cannot be made by mixing other lights.", vi: "Nhưng mọi màu ánh sáng có thể tạo từ chỉ ba màu; ba màu này không thể tạo bằng cách trộn ánh sáng khác." },
            { en: "Light mixes ==differently from paint==, so its primary colours are not the paint ones.", vi: "Ánh sáng trộn màu ==khác với sơn==, nên màu cơ bản của ánh sáng không giống của sơn." }
          ], ideas: [0] },
          { fig: { svg: figPrimary, caption: { en: "The primary colours of light", vi: "Các màu cơ bản của ánh sáng" } } },

          { h: { en: "Adding colours of light", vi: "Cộng các màu ánh sáng" } },
          { pts: [
            { en: "Shine three beams, one of each primary colour, so that they overlap.", vi: "Chiếu ba chùm sáng, mỗi chùm một màu cơ bản, cho chúng chồng lên nhau." },
            { en: "red + green = yellow;  red + blue = **magenta**;  blue + green = **cyan**.", vi: "đỏ + lục = vàng;  đỏ + lam = **đỏ cánh sen (magenta)**;  lam + lục = **lục lam (cyan)**." },
            { en: "red + green + blue = ==white==.", vi: "đỏ + lục + lam = ==trắng==." }
          ], ideas: [1] },
          { fig: { svg: figVenn, caption: { en: "Three primary beams overlapping on a dark wall", vi: "Ba chùm màu cơ bản chồng lên nhau trên tường tối" } } },
          { pts: [
            { en: "Every colour on a phone, computer or TV screen comes from ==mixing the three primary colours==.", vi: "Mọi màu trên màn hình điện thoại, máy tính, ti vi đều do ==trộn ba màu cơ bản==." },
            { en: "Look very closely at some screens and you can see tiny separate red, green and blue sources.", vi: "Nhìn thật gần một số màn hình, em thấy những nguồn sáng đỏ, lục, lam nhỏ tách riêng." },
            { en: "Changing how bright each primary is gives many more colours; the book says most screens show 256.", vi: "Thay đổi độ sáng mỗi màu cơ bản cho nhiều màu hơn nữa; sách viết phần lớn màn hình hiển thị 256 màu." },
            { en: "Orange = red + green, with the ==red brighter== than the green. Research says 256 is about the most colours people can tell apart.", vi: "Cam = đỏ + lục, với ==đỏ sáng hơn== lục. Nghiên cứu cho biết 256 là số màu tối đa người ta phân biệt được." }
          ], ideas: [2] },

          { h: { en: "Subtracting colours of light", vi: "Trừ các màu ánh sáng" } },
          { key: { en: "**Coloured filters** remove colours: they ==transmit their own colour== and absorb the rest.", vi: "**Tấm lọc màu (coloured filters)** bớt màu: chúng ==truyền qua màu của chính nó== và hấp thụ phần còn lại." }, ideas: [3] },
          { pts: [
            { en: "In chemistry a filter removes something from a mixture; a colour filter removes colours from light.", vi: "Trong hoá học, cái lọc tách một chất khỏi hỗn hợp; tấm lọc màu bớt màu khỏi ánh sáng." },
            { en: "Coloured transparent glass or plastic in front of white light will **transmit** (let through) only its own colour.", vi: "Kính hay nhựa màu trong suốt đặt trước ánh sáng trắng chỉ **truyền qua (transmit)** màu của nó." },
            { en: "All the other colours are **absorbed**.", vi: "Tất cả các màu khác **bị hấp thụ (absorbed)**." }
          ], ideas: [3] },
          { pts: [
            { en: "Traffic lights use three identical white lamps behind red, yellow and green filters.", vi: "Đèn giao thông dùng ba bóng trắng giống nhau đặt sau tấm lọc đỏ, vàng và lục." },
            { en: "The lamp's white light has seven colours; at the red filter only red gets through, the other six are absorbed.", vi: "Ánh sáng trắng của bóng có bảy màu; tới tấm lọc đỏ chỉ đỏ đi qua, sáu màu kia bị hấp thụ." },
            { en: "This is **subtraction** of light: ==six colours taken away, red left==. The yellow and green filters work the same way.", vi: "Đây là **sự trừ (subtraction)** ánh sáng: ==bớt sáu màu, còn lại đỏ==. Tấm lọc vàng và lục cũng hoạt động như vậy." }
          ], ideas: [4] },
          { fig: { svg: figRedFilter, caption: { en: "A red filter transmits only red", vi: "Tấm lọc đỏ chỉ cho màu đỏ đi qua" } } },
          { pts: [
            { en: "A blue stage light is a white lamp inside a black case with a blue filter; change the filter to change the colour.", vi: "Đèn sân khấu màu lam là bóng trắng trong vỏ đen có tấm lọc lam; thay tấm lọc để đổi màu." },
            { en: "Photographers sometimes put coloured filters on a camera for special effects, e.g. a cyan cellophane filter.", vi: "Nhiếp ảnh gia đôi khi lắp tấm lọc màu lên máy ảnh để tạo hiệu ứng, ví dụ giấy bóng kính màu lục lam." }
          ], ideas: [5] },
          { pts: [
            { en: "Like numbers, colours of light can be subtracted ==until nothing is left==.", vi: "Giống các con số, màu ánh sáng có thể trừ ==đến khi không còn gì==." },
            { en: "White light on a green filter: only green gets through.", vi: "Ánh sáng trắng chiếu vào tấm lọc lục: chỉ lục đi qua." },
            { en: "That green light on a red filter: no light gets through, because a red filter absorbs green.", vi: "Ánh sáng lục đó chiếu vào tấm lọc đỏ: không ánh sáng nào đi qua, vì tấm lọc đỏ hấp thụ màu lục." }
          ], ideas: [6] },
          { fig: { svg: figTwoFilters, caption: { en: "Two different filters, one after the other", vi: "Hai tấm lọc khác màu đặt nối tiếp" } } },

          { h: { en: "Seeing colours", vi: "Nhìn thấy màu sắc" } },
          { key: { en: "We see a **non-luminous** object by the light it ==reflects==.", vi: "Ta thấy vật **không tự phát sáng (non-luminous)** nhờ ánh sáng nó ==phản xạ==." }, ideas: [7] },
          { pts: [
            { en: "Non-luminous means the object gives out no light of its own.", vi: "Không tự phát sáng nghĩa là vật không tự phát ra ánh sáng của riêng nó." },
            { en: "In white light a flower looks yellow because it ==reflects only yellow== and absorbs the other six colours.", vi: "Trong ánh sáng trắng, bông hoa trông vàng vì nó ==chỉ phản xạ màu vàng== và hấp thụ sáu màu kia." },
            { en: "A white object reflects all colours equally; a black object absorbs them all and reflects none.", vi: "Vật trắng phản xạ mọi màu như nhau; vật đen hấp thụ tất cả và không phản xạ màu nào." }
          ], ideas: [7] },
          { fig: { svg: figFlower, caption: { en: "Why the flower looks yellow", vi: "Vì sao bông hoa trông màu vàng" } } },
          { fig: { svg: figBalls, caption: { en: "Black, red and white balls in white light", vi: "Quả bóng đen, đỏ và trắng trong ánh sáng trắng" } } },
          { pts: [
            { en: "Red objects reflect only red light and blue objects only blue; they absorb all other colours.", vi: "Vật đỏ chỉ phản xạ ánh sáng đỏ, vật lam chỉ phản xạ lam; chúng hấp thụ mọi màu khác." },
            { en: "In white light the red cube looks red and the blue cube looks blue.", vi: "Trong ánh sáng trắng, khối đỏ trông đỏ và khối lam trông lam." },
            { en: "In blue light the red cube looks ==black==: there is no red to reflect, and the blue is absorbed.", vi: "Trong ánh sáng lam, khối đỏ trông ==đen==: không có màu đỏ để phản xạ, còn màu lam bị hấp thụ." },
            { en: "In red light the blue cube looks black for the same reason.", vi: "Trong ánh sáng đỏ, khối lam trông đen vì lí do tương tự." }
          ], ideas: [8] },
          { fig: { svg: figCubes, caption: { en: "The same two cubes in white, blue and red light", vi: "Hai khối hộp ấy trong ánh sáng trắng, lam và đỏ" } } },
          { q: [
            { en: "Name the three primary colours of light.", vi: "Kể tên ba màu cơ bản của ánh sáng." },
            { en: "Which colour do you get by adding red + blue light? Red + green? All three?", vi: "Cộng ánh sáng đỏ + lam được màu gì? Đỏ + lục? Cả ba màu?" },
            { en: "A stage light has a white lamp. What colour is seen with a yellow filter? With an orange filter?", vi: "Đèn sân khấu có bóng trắng. Thấy màu gì với tấm lọc vàng? Với tấm lọc cam?" },
            { en: "A green ball looks green and a blue ball looks black. Which colours of light could be shining on each?", vi: "Quả bóng lục trông lục, quả bóng lam trông đen. Mỗi quả có thể đang được chiếu ánh sáng màu nào?" },
            { en: "A T-shirt looks red. Choose the three explanations that could be true.", vi: "Chiếc áo phông trông đỏ. Chọn ba cách giải thích có thể đúng." }
          ] },
          { pts: [
            { en: "The questions practise primary colours, adding colours, filters and the colours of objects.", vi: "Các câu hỏi luyện màu cơ bản, cộng màu, tấm lọc và màu của vật." }
          ], ideas: [9] },

          { h: { en: "Activity: Making colours on the screen", vi: "Hoạt động: Tạo màu trên màn hình" } },
          { pts: [
            { en: "Word-processing and slide apps have 'more colours' options with RGB sliders.", vi: "Ứng dụng soạn thảo và trình chiếu có mục 'more colours' với các thanh trượt RGB." },
            { en: "RGB = red, green, blue, the primary colours of light.", vi: "RGB = red, green, blue (đỏ, lục, lam), ba màu cơ bản của ánh sáng." },
            { en: "Bright red: R at maximum, G and B at zero. Bright yellow: R and G at maximum, B at zero.", vi: "Đỏ tươi: R tối đa, G và B bằng 0. Vàng tươi: R và G tối đa, B bằng 0." },
            { en: "Try making magenta, cyan, white and black, then colours of your own. Write down each RGB setting.", vi: "Thử tạo đỏ cánh sen, lục lam, trắng và đen, rồi các màu tự chọn. Ghi lại thông số RGB của mỗi màu." }
          ], ideas: [10] },
          { fig: { svg: figRGB, caption: { en: "RGB sliders set for bright red", vi: "Thanh trượt RGB chỉnh cho màu đỏ tươi" } } },

          { h: { en: "Think like a scientist: Identify the colour", vi: "Tư duy khoa học: Nhận diện màu" } },
          { pts: [
            { en: "You need white and coloured paper, coloured pens, flashlights, coloured filters and a room you can darken.", vi: "Cần giấy trắng và giấy màu, bút màu, đèn pin, tấm lọc màu và phòng có thể làm tối." },
            { en: "Write colour names on coloured paper with pens that do not have to match, e.g. 'red' in green pen on yellow paper.", vi: "Viết tên màu lên giấy màu bằng bút không nhất thiết khớp, ví dụ chữ 'red' bút lục trên giấy vàng." },
            { en: "Light the paper through a red filter. Someone from another group names the paper colour and the pen colours.", vi: "Chiếu giấy qua tấm lọc đỏ. Một bạn nhóm khác nói màu giấy và màu bút." },
            { en: "Change words, pens, paper and filters and repeat. Which combinations were easiest and hardest to get right?", vi: "Đổi chữ, bút, giấy, tấm lọc rồi lặp lại. Tổ hợp nào dễ đoán đúng nhất, khó nhất?" }
          ], ideas: [11] }
        ]
      },

      // ======================= 6.5 Galaxies =======================
      "6.5": {
        defs: {
          "galaxy": { en: "a huge group of stellar dust, gas, stars and solar systems held together by gravity", vi: "một tập hợp khổng lồ gồm bụi sao, khí, các ngôi sao và các hệ mặt trời được lực hấp dẫn giữ lại" },
          "spiral": { en: "a shape that winds round and round outwards from a centre, with arms", vi: "hình xoáy vòng từ tâm ra ngoài, có các nhánh" },
          "Universe": { en: "all of space and everything in it", vi: "toàn bộ không gian và mọi thứ trong đó" },
          "elliptical": { en: "shaped like an ellipse – a stretched circle, with no arms", vi: "có dạng elip – hình tròn bị kéo dài, không có nhánh" },
          "irregular": { en: "with no regular shape", vi: "không có hình dạng đều đặn" },
          "stellar dust": { en: "the dust found in space", vi: "bụi trong không gian vũ trụ" }
        },
        blocks: [
          { h: { en: "Getting started", vi: "Khởi động" } },
          { pts: [
            { en: "In pairs, put these in order from smallest to largest: star, solar system, planet, galaxy, moon.", vi: "Theo cặp, xếp theo thứ tự từ nhỏ đến lớn: ngôi sao, hệ mặt trời, hành tinh, thiên hà, vệ tinh." }
          ], ideas: [0] },

          { h: { en: "The Milky Way", vi: "Ngân Hà" } },
          { key: { en: "The milky band across a dark sky is part of our own **galaxy**, ==the Milky Way==.", vi: "Dải màu sữa vắt ngang bầu trời tối là một phần **thiên hà (galaxy)** của chúng ta, ==Ngân Hà==." }, ideas: [0] },
          { pts: [
            { en: "You see it on a clear night far from lights; a camera set for very low light shows it well.", vi: "Em thấy nó vào đêm quang, xa ánh đèn; máy ảnh chỉnh cho ánh sáng rất yếu chụp rõ nó." },
            { en: "The word 'galaxy' comes from a Greek word meaning 'milky'.", vi: "Từ 'galaxy' bắt nguồn từ một từ Hy Lạp nghĩa là 'sữa'." }
          ], ideas: [0] },

          { h: { en: "Shapes of galaxies", vi: "Hình dạng các thiên hà" } },
          { pts: [
            { en: "The Milky Way is a **spiral** galaxy: from far away it would look like a spiral.", vi: "Ngân Hà là thiên hà **xoắn ốc (spiral)**: nhìn từ rất xa nó trông như hình xoắn ốc." },
            { en: "We live inside it, so we see only ==one 'arm'==: that is the band across the sky.", vi: "Ta sống bên trong nó nên chỉ thấy ==một 'nhánh'==: đó là dải sáng ngang trời." },
            { en: "Most stars we see at night belong to our galaxy. It has an estimated 250 000 000 stars, our Sun among them.", vi: "Hầu hết sao ta thấy ban đêm thuộc thiên hà của ta. Ước tính nó có 250 000 000 ngôi sao, kể cả Mặt Trời." }
          ], ideas: [1] },
          { fig: { svg: figMilkyWay, caption: { en: "The Milky Way from outside and from inside", vi: "Ngân Hà nhìn từ bên ngoài và từ bên trong" } } },
          { pts: [
            { en: "There are other galaxies in the **Universe** – the word for ==all of space and everything in it==.", vi: "Có những thiên hà khác trong **Vũ trụ (Universe)** – từ chỉ ==toàn bộ không gian và mọi thứ trong đó==." }
          ], ideas: [2] },
          { pts: [
            { en: "Galaxies are grouped by shape: spiral, **elliptical** or **irregular**.", vi: "Các thiên hà được xếp loại theo hình dạng: xoắn ốc, **hình elip (elliptical)** hoặc **không đều (irregular)**." },
            { en: "The closest known galaxy to us is the Canis Major Dwarf Galaxy; the book calls it elliptical.", vi: "Thiên hà gần ta nhất đã biết là thiên hà Lùn Đại Khuyển; sách gọi nó là thiên hà elip." },
            { en: "It is 240 000 million million km away.", vi: "Nó cách chúng ta 240 000 triệu triệu km." }
          ], ideas: [3] },
          { fig: { svg: figShapes, caption: { en: "The three shapes of galaxy", vi: "Ba hình dạng thiên hà" } } },

          { h: { en: "What are galaxies made of?", vi: "Thiên hà được tạo nên từ gì?" } },
          { key: { en: "A galaxy is **stellar dust**, gas, stars and solar systems ==held together by gravity==.", vi: "Thiên hà gồm **bụi sao (stellar dust)**, khí, các ngôi sao và các hệ mặt trời ==được lực hấp dẫn giữ lại==." }, ideas: [4] },
          { pts: [
            { en: "Stellar dust is dust in space. Earth is passing through a cloud of it with about one particle per million m³!", vi: "Bụi sao là bụi trong không gian. Trái Đất đang đi qua một đám mây bụi sao chỉ khoảng một hạt mỗi triệu m³!" }
          ], ideas: [4] },
          { fig: { svg: figContents, caption: { en: "What a galaxy contains", vi: "Những thành phần của một thiên hà" } } },
          { pts: [
            { en: "The gravity is strong because galaxies have ==very large mass==.", vi: "Lực hấp dẫn mạnh vì thiên hà có ==khối lượng rất lớn==." },
            { en: "Even at the speed of light (300 000 km/s), crossing the Milky Way would take over 100 000 years.", vi: "Dù đi với tốc độ ánh sáng (300 000 km/s), băng qua Ngân Hà cũng mất hơn 100 000 năm." },
            { en: "Its mass is estimated at 1 500 000 000 000 times the mass of the Sun.", vi: "Khối lượng của nó ước tính gấp 1 500 000 000 000 lần khối lượng Mặt Trời." }
          ], ideas: [5] },

          { h: { en: "How many galaxies are there?", vi: "Có bao nhiêu thiên hà?" } },
          { pts: [
            { en: "Scientists counted galaxies in one part of space, then multiplied up: about ==100 000 000 000 galaxies==.", vi: "Các nhà khoa học đếm thiên hà trong một vùng không gian rồi nhân lên: khoảng ==100 000 000 000 thiên hà==." },
            { en: "The estimate may be wrong: the counted part may hold more or fewer galaxies than elsewhere.", vi: "Ước tính có thể sai: vùng đã đếm có thể nhiều hoặc ít thiên hà hơn những nơi khác." },
            { en: "Also, the total volume of the Universe may not be known accurately.", vi: "Ngoài ra, tổng thể tích của Vũ trụ có thể chưa được biết chính xác." }
          ], ideas: [6] },
          { q: [
            { en: "Name the three shapes of galaxy.", vi: "Kể tên ba hình dạng thiên hà." },
            { en: "Which of these are found in galaxies: planet, star, Universe, stellar gas?", vi: "Những thứ nào có trong thiên hà: hành tinh, ngôi sao, Vũ trụ, khí giữa các sao?" },
            { en: "Which force holds the parts of a galaxy together?", vi: "Lực nào giữ các phần của thiên hà lại với nhau?" },
            { en: "Why are most stars in our night sky from our own galaxy?", vi: "Vì sao hầu hết sao trên bầu trời đêm thuộc thiên hà của chúng ta?" },
            { en: "Why can scientists only estimate the number of stars in the Milky Way?", vi: "Vì sao các nhà khoa học chỉ ước tính được số sao trong Ngân Hà?" }
          ] },

          { h: { en: "Think like a scientist: Estimating large numbers", vi: "Tư duy khoa học: Ước tính số lớn" } },
          { key: { en: "Too many stars to count – so estimate. Counting sand grains is an ==analogy== for this.", vi: "Có quá nhiều sao để đếm – nên ta ước tính. Đếm hạt cát là một ==phép so sánh== cho việc này." }, ideas: [7] },
          { pts: [
            { en: "Class: a large cup of coarse sand and one small container. Each group: hand lens, white paper, calculator.", vi: "Cả lớp: một cốc lớn đựng cát thô và một bình nhỏ. Mỗi nhóm: kính lúp, giấy trắng, máy tính bỏ túi." },
            { en: "Tip out a few grains, separate and count them, then put them into the small container. Repeat.", vi: "Đổ ra vài hạt, tách và đếm, rồi cho vào bình nhỏ. Lặp lại." },
            { en: "As a class, choose mass or volume; measure the grains in the small container, then all the sand in the large one.", vi: "Cả lớp chọn đo khối lượng hay thể tích; đo số hạt trong bình nhỏ, rồi toàn bộ cát trong bình lớn." }
          ], ideas: [7] },
          { pts: [
            { en: "G = grains the class put in the small container; S = their mass or volume; L = mass or volume of the large container.", vi: "G = số hạt cả lớp cho vào bình nhỏ; S = khối lượng/thể tích của chúng; L = khối lượng/thể tích cát trong bình lớn." },
            { en: "Estimated grains in the large container = ==G × L ÷ S==.", vi: "Số hạt ước tính trong bình lớn = ==G × L ÷ S==." }
          ], ideas: [8] },
          { fig: { svg: figEstimate, caption: { en: "Count a small sample, then scale up", vi: "Đếm một mẫu nhỏ rồi nhân theo tỉ lệ" } } },
          { q: [
            { en: "Why is this better than counting every grain? Why may the estimate be inaccurate, and how could it be improved?", vi: "Vì sao cách này tốt hơn đếm hết? Vì sao ước tính có thể chưa chính xác, và cải thiện thế nào?" },
            { en: "How is working as a whole class like scientists studying the Milky Way together?", vi: "Làm việc cả lớp giống cách các nhà khoa học cùng nghiên cứu Ngân Hà thế nào?" },
            { en: "How long would counting every grain take? How could you estimate the grains on a beach?", vi: "Đếm hết mọi hạt mất bao lâu? Làm sao ước tính số hạt cát trên một bãi biển?" }
          ] }
        ]
      },

      // ======================= 6.6 Rocks in space =======================
      "6.6": {
        defs: {
          "asteroids": { en: "rocky objects that orbit the Sun, smaller than planets", vi: "những vật bằng đá quay quanh Mặt Trời, nhỏ hơn các hành tinh" },
          "asteroid belt": { en: "the part of the Solar System between the orbits of Mars and Jupiter where most asteroids are", vi: "vùng của Hệ Mặt Trời giữa quỹ đạo Sao Hoả và Sao Mộc, nơi có hầu hết tiểu hành tinh" },
          "craters": { en: "bowl-shaped hollows in the surface of a planet, moon or asteroid", vi: "những hố lõm hình chiếc bát trên bề mặt hành tinh, vệ tinh hay tiểu hành tinh" },
          "impacts": { en: "objects crashing into one another", vi: "các vật lao vào va chạm với nhau" }
        },
        blocks: [
          { h: { en: "Getting started", vi: "Khởi động" } },
          { pts: [
            { en: "In groups, list the different kinds of object in the Solar System.", vi: "Theo nhóm, liệt kê các loại vật thể khác nhau trong Hệ Mặt Trời." },
            { en: "Scientists believe asteroids are rocks ==left over from when the Solar System formed==.", vi: "Các nhà khoa học tin tiểu hành tinh là những khối đá ==còn sót lại từ khi Hệ Mặt Trời hình thành==." }
          ], ideas: [0] },

          { h: { en: "Asteroids", vi: "Tiểu hành tinh" } },
          { key: { en: "**Asteroids** are objects made of rock that ==orbit the Sun==.", vi: "**Tiểu hành tinh (asteroids)** là những vật bằng đá ==quay quanh Mặt Trời==." }, ideas: [0] },
          { pts: [
            { en: "They are up to 975 km across; the smallest one studied is only 2 m across.", vi: "Chúng rộng tới 975 km; tiểu hành tinh nhỏ nhất từng được nghiên cứu chỉ rộng 2 m." },
            { en: "Like rocks on Earth, most are not regular shapes; scientists say they look like ==potatoes==.", vi: "Giống đá trên Trái Đất, phần lớn có hình dạng không đều; các nhà khoa học nói chúng giống ==củ khoai tây==." }
          ], ideas: [0, 1] },
          { pts: [
            { en: "Most asteroids orbit between the orbits of Mars and Jupiter: the **asteroid belt**.", vi: "Hầu hết tiểu hành tinh quay giữa quỹ đạo Sao Hoả và Sao Mộc: **vành đai tiểu hành tinh (asteroid belt)**." },
            { en: "There are ==millions== of asteroids; some have been studied and given names.", vi: "Có ==hàng triệu== tiểu hành tinh; một số đã được nghiên cứu và đặt tên." }
          ], ideas: [2] },
          { fig: { svg: figBelt, caption: { en: "The asteroid belt lies between Mars and Jupiter", vi: "Vành đai tiểu hành tinh nằm giữa Sao Hoả và Sao Mộc" } } },
          { pts: [
            { en: "The largest asteroid, Ceres, was found in 1801. At first it was thought to be a new planet.", vi: "Tiểu hành tinh lớn nhất, Ceres, được tìm ra năm 1801. Lúc đầu người ta tưởng đó là hành tinh mới." },
            { en: "It looked much smaller than a planet, so the new word 'asteroid' was brought in.", vi: "Nó trông nhỏ hơn hành tinh rất nhiều, nên từ mới 'tiểu hành tinh' ra đời." },
            { en: "A spacecraft photo (2015) shows Ceres is round, 975 km across and covered with **craters**.", vi: "Ảnh tàu vũ trụ chụp (2015) cho thấy Ceres tròn, đường kính 975 km và phủ đầy **hố va chạm (craters)**." },
            { en: "Like some planets it has a core, a mantle and a crust; it might have become a planet if it had kept growing.", vi: "Giống một số hành tinh, nó có lõi, lớp phủ và lớp vỏ; có thể nó đã thành hành tinh nếu tiếp tục lớn lên." }
          ], ideas: [3] },
          { pts: [
            { en: "Itokawa, one of the smallest asteroids visited by a spacecraft, is about 530 m long and 250 m wide.", vi: "Itokawa, một trong những tiểu hành tinh nhỏ nhất được tàu vũ trụ ghé thăm, dài khoảng 530 m và rộng 250 m." },
            { en: "In 2005 a spacecraft collected samples from its surface – more evidence of ==how the Solar System formed==.", vi: "Năm 2005 một tàu vũ trụ lấy mẫu bề mặt của nó – thêm bằng chứng về ==cách Hệ Mặt Trời hình thành==." }
          ], ideas: [4] },
          { fig: { svg: figRocks, caption: { en: "Ceres, a potato-shaped asteroid and Itokawa (not to scale)", vi: "Ceres, một tiểu hành tinh hình củ khoai tây và Itokawa (không theo tỉ lệ)" } } },
          { pts: [
            { en: "Itokawa seems built from lumps of rock from small planets or moons broken up by **impacts**.", vi: "Itokawa có vẻ được ghép từ các khối đá của những hành tinh nhỏ hay vệ tinh bị vỡ do **va chạm (impacts)**." },
            { en: "Its gravity is weak because it is small; passing near a planet, tidal forces can change its shape.", vi: "Lực hấp dẫn của nó yếu vì nó nhỏ; khi đi gần một hành tinh, lực thuỷ triều có thể làm đổi hình dạng của nó." },
            { en: "Some small asteroids spin fast: they must be ==one single rock==, as their gravity could not hold loose pieces.", vi: "Một số tiểu hành tinh nhỏ quay nhanh: chúng phải là ==một khối đá duy nhất==, vì lực hấp dẫn của chúng không giữ nổi các mảnh rời." }
          ], ideas: [5] },

          { h: { en: "Asteroids and Earth", vi: "Tiểu hành tinh và Trái Đất" } },
          { pts: [
            { en: "Scientists think a large asteroid hits Earth on average ==every 130 000 years==; small ones hit very often.", vi: "Các nhà khoa học cho rằng trung bình ==130 000 năm== có một tiểu hành tinh lớn va vào Trái Đất; tiểu hành tinh nhỏ va rất thường xuyên." },
            { en: "A map of impacts from 1994 to 2013 shows hits all over the world. Many small asteroids break up in the atmosphere.", vi: "Bản đồ va chạm từ 1994 đến 2013 cho thấy các điểm va khắp thế giới. Nhiều tiểu hành tinh nhỏ vỡ ra trong khí quyển." },
            { en: "Two reasons for impacts: Earth's gravity pulls strongly on passing objects, and many orbits pass close to Earth.", vi: "Hai lí do va chạm: lực hấp dẫn của Trái Đất kéo mạnh các vật đi ngang qua, và nhiều quỹ đạo đi gần Trái Đất." }
          ], ideas: [6] },
          { fig: { svg: figEarthImpacts, caption: { en: "Why asteroids hit Earth", vi: "Vì sao tiểu hành tinh va vào Trái Đất" } } },
          { q: [
            { en: "Describe what the word 'asteroid' means.", vi: "Mô tả nghĩa của từ 'tiểu hành tinh'." },
            { en: "Some asteroids are 300 to 500 m across. Why do they count as small objects in the Solar System?", vi: "Một số tiểu hành tinh rộng 300 đến 500 m. Vì sao chúng được xếp là vật nhỏ trong Hệ Mặt Trời?" },
            { en: "Ceres is covered with craters. Suggest how they formed.", vi: "Ceres phủ đầy hố va chạm. Hãy đề xuất chúng hình thành thế nào." },
            { en: "Where did the rocks that make up asteroids come from?", vi: "Đá tạo nên tiểu hành tinh đến từ đâu?" }
          ] },
          { pts: [
            { en: "The questions check what asteroids are, their size, craters and where their rock came from.", vi: "Các câu hỏi kiểm tra tiểu hành tinh là gì, kích thước, hố va chạm và nguồn gốc của đá." }
          ], ideas: [7] },

          { h: { en: "Activity: Making a model asteroid", vi: "Hoạt động: Làm mô hình tiểu hành tinh" } },
          { pts: [
            { en: "You need small rocks, coarse sand, glue for stone, black and white acrylic paint, mixing trays and brushes.", vi: "Cần những viên đá nhỏ, cát thô, keo dán đá, sơn acrylic đen và trắng, khay pha sơn và cọ." },
            { en: "Plan from pictures, glue sand on a rock for a rough surface, then paint it in greys mixed from black and white.", vi: "Lên ý tưởng từ hình ảnh, dán cát lên đá cho bề mặt sần, rồi sơn các sắc xám pha từ đen và trắng." },
            { en: "Put the class's models together to make part of an asteroid belt.", vi: "Ghép mô hình của cả lớp thành một phần vành đai tiểu hành tinh." },
            { en: "Questions: name one way your model shows that asteroids are different from planets.", vi: "Câu hỏi: nêu một điểm mô hình cho thấy tiểu hành tinh khác hành tinh." },
            { en: "How many times wider is Jupiter (140 000 km) than a 200 km asteroid? How big would a Jupiter model be on your scale?", vi: "Sao Mộc (140 000 km) lớn gấp mấy lần tiểu hành tinh 200 km? Mô hình Sao Mộc cùng tỉ lệ sẽ cỡ nào?" }
          ], ideas: [8] },

          { h: { en: "Think like a scientist: What happened at Tunguska?", vi: "Tư duy khoa học: Chuyện gì xảy ra ở Tunguska?" } },
          { key: { en: "Use evidence to ==support or contradict== each hypothesis about a huge explosion.", vi: "Dùng bằng chứng để ==ủng hộ hoặc bác bỏ== từng giả thuyết về một vụ nổ khổng lồ." }, ideas: [9] },
          { pts: [
            { en: "Facts: Tunguska is in northern Russia, far from towns, in a forest with many trees.", vi: "Dữ kiện: Tunguska ở miền bắc nước Nga, xa thị trấn, trong một khu rừng nhiều cây." },
            { en: "On the morning of 30 June 1908 a huge explosion happened 5 to 10 km above the ground.", vi: "Sáng 30/6/1908 có một vụ nổ rất lớn ở độ cao 5 đến 10 km trên mặt đất." },
            { en: "People over 800 km away saw and heard it; vibrations were recorded almost 5000 km away; trees fell over 2000 km².", vi: "Người ở cách hơn 800 km thấy và nghe được; rung động ghi được ở cách gần 5000 km; cây đổ trên 2000 km²." },
            { en: "Hypotheses: a comet, a type of volcano, a new bomb being tested, an alien spacecraft, an asteroid.", vi: "Các giả thuyết: sao chổi, một loại núi lửa, thử bom mới, tàu vũ trụ người ngoài hành tinh, tiểu hành tinh." }
          ], ideas: [9] },
          { pts: [
            { en: "Evidence: the fallen trees all point outwards from a central position.", vi: "Bằng chứng: cây đổ đều hướng ra ngoài từ một vị trí ở giữa." },
            { en: "Very powerful bombs were first made in 1945, and no bomb this powerful has ever been made.", vi: "Bom rất mạnh được chế tạo lần đầu năm 1945, và chưa từng có quả bom nào mạnh như vậy." },
            { en: "Tunguska is very far from tectonic plate boundaries. Most comets break up higher than 10 km; only a small part of a comet is rock.", vi: "Tunguska rất xa ranh giới mảng kiến tạo. Đa số sao chổi vỡ ở độ cao trên 10 km; chỉ một phần nhỏ sao chổi là đá." },
            { en: "Small rocky pieces found there show signs of falling through the air at high speed; no metal parts were found.", vi: "Những mảnh đá nhỏ tìm thấy có dấu hiệu rơi qua khí quyển với tốc độ rất cao; không tìm thấy bộ phận kim loại nào." }
          ], ideas: [9] },
          { fig: { svg: figTunguska, caption: { en: "One piece of evidence: the pattern of fallen trees", vi: "Một bằng chứng: kiểu cây đổ" } } },
          { q: [
            { en: "Using the evidence (and facts from this topic), say whether each hypothesis is supported or contradicted.", vi: "Dùng bằng chứng (và dữ kiện trong bài), cho biết mỗi giả thuyết được ủng hộ hay bị bác bỏ." },
            { en: "Which hypotheses are most likely, and which most unlikely?", vi: "Giả thuyết nào khả dĩ nhất, giả thuyết nào ít khả dĩ nhất?" },
            { en: "What are the limitations of your conclusions?", vi: "Kết luận của em có những hạn chế gì?" }
          ] },
          { pts: [
            { en: "Peer-assessment: find a group with different answers. Are you convinced? If not, can you see why they decided that?", vi: "Đánh giá đồng đẳng: tìm nhóm có câu trả lời khác. Em có bị thuyết phục không? Nếu không, em có hiểu vì sao họ kết luận vậy?" }
          ], ideas: [10] }
        ]
      }
    }
  });
})();

// 🔭 Going further — "Did you know?" cards (one per point of each section's `extend`; BOOKPAGE_GUIDE.md)
(function (pg) {
  const s = pg.sections;
  s["6.1"].extend = [
    { src: 0, icon: "🪞", tag: { en: "Surfaces", vi: "Bề mặt" },
      q: { en: "Why can you see your face in a still lake but not in a sheet of paper?", vi: "Vì sao soi được mặt trong hồ lặng mà không soi được trên tờ giấy?" },
      a: { en: "A very smooth surface reflects parallel rays as parallel rays, so it forms a clear image. A rough surface like paper ==scatters light in all directions== (diffuse reflection).", vi: "Bề mặt rất nhẵn phản xạ các tia song song thành các tia song song nên cho ảnh rõ. Bề mặt gồ ghề như giấy làm ánh sáng tán xạ mọi hướng (phản xạ khuếch tán)." } },
    { src: 1, icon: "📐", tag: { en: "More rules", vi: "Thêm quy tắc" },
      q: { en: "Is there more to the law of reflection?", vi: "Định luật phản xạ còn gì nữa không?" },
      a: { en: "Yes: the reflected ray lies in the same plane as the incident ray and the normal. The image in a plane mirror is virtual, the same size as the object and ==as far behind the mirror as the object is in front==.", vi: "Có: tia phản xạ nằm trong mặt phẳng chứa tia tới và pháp tuyến. Ảnh qua gương phẳng là ảnh ảo, lớn bằng vật và cách gương một khoảng bằng vật." } },
    { src: 2, icon: "🏍️", tag: { en: "Vietnam", vi: "Việt Nam" },
      q: { en: "Why are there round mirrors on mountain bends?", vi: "Vì sao ở khúc cua đèo có gương tròn?" },
      a: { en: "On bends such as the Hai Van Pass, convex mirrors show a ==wide view of the road==. A submarine periscope uses two plane mirrors tilted at 45°.", vi: "Ở khúc cua như đèo Hải Vân, gương cầu lồi cho thấy một vùng đường rộng. Kính tiềm vọng tàu ngầm dùng hai gương phẳng đặt nghiêng 45°." } }
  ];
  s["6.2"].extend = [
    { src: 0, icon: "🔢", tag: { en: "Maths", vi: "Toán" },
      q: { en: "How can we put a number on how much a material slows light?", vi: "Làm sao đo bằng số mức một chất làm chậm ánh sáng?" },
      a: { en: "Refractive index n = speed in air ÷ speed in the material. Water: 300 000 ÷ 225 000 ≈ 1.33; glass about 1.5. ==The bigger n, the more the ray bends.==", vi: "Chiết suất n = tốc độ trong không khí ÷ tốc độ trong chất. Nước: 300 000 ÷ 225 000 ≈ 1.33; thuỷ tinh khoảng 1.5. n càng lớn, tia càng bị lệch nhiều." } },
    { src: 1, icon: "💎", tag: { en: "Record", vi: "Kỉ lục" },
      q: { en: "Why do diamonds sparkle so much?", vi: "Vì sao kim cương lấp lánh đến vậy?" },
      a: { en: "In diamond light travels at only about 124 000 km/s – ==much slower than in glass== – so rays bend very strongly.", vi: "Trong kim cương ánh sáng chỉ đi khoảng 124 000 km/s – chậm hơn nhiều so với trong thuỷ tinh – nên tia bị bẻ rất mạnh." } },
    { src: 2, icon: "🛣️", tag: { en: "Everyday", vi: "Đời sống" },
      q: { en: "Why does a hot road seem to have puddles far ahead?", vi: "Vì sao đường nhựa nóng như có vũng nước ở xa?" },
      a: { en: "Hot air just above the road refracts light from the sky, curving it up into your eyes. You see the sky on the road: ==a mirage==.", vi: "Lớp không khí nóng sát mặt đường khúc xạ ánh sáng từ bầu trời, uốn nó lên mắt em. Em thấy bầu trời trên mặt đường: đó là ảo ảnh." } }
  ];
  s["6.3"].extend = [
    { src: 0, icon: "🌈", tag: { en: "Rainbows", vi: "Cầu vồng" },
      q: { en: "Which colour is on the outside of a rainbow?", vi: "Màu nào ở phía ngoài cầu vồng?" },
      a: { en: "In the main rainbow red is on the outer edge and violet inside. A fainter second bow outside has the colours ==the other way round==, because light reflects twice inside the drops.", vi: "Trong cầu vồng chính, đỏ ở mép ngoài, tím ở trong. Cầu vồng thứ hai mờ hơn ở phía ngoài có thứ tự màu đảo ngược, vì ánh sáng phản xạ hai lần trong giọt nước." } },
    { src: 1, icon: "✈️", tag: { en: "Shape", vi: "Hình dạng" },
      q: { en: "Is a rainbow really an arch?", vi: "Cầu vồng có thật là hình vòng cung?" },
      a: { en: "It is really a ==full circle== centred opposite the Sun. From the ground we see only an arch; from a plane you can sometimes see the whole ring.", vi: "Thực ra nó là một vòng tròn có tâm ở phía đối diện Mặt Trời. Trên mặt đất ta chỉ thấy một cung; từ máy bay đôi khi thấy cả vòng." } },
    { src: 2, icon: "🫧", tag: { en: "Memory trick", vi: "Mẹo ghi nhớ" },
      q: { en: "Is there a Vietnamese way to remember the order?", vi: "Có câu nhớ thứ tự màu bằng tiếng Việt không?" },
      a: { en: "Đỏ – Cam – Vàng – Lục – Lam – Chàm – Tím. CDs, oil films and soap bubbles also show rainbow colours, but by ==a different effect== (interference).", vi: "Đỏ – Cam – Vàng – Lục – Lam – Chàm – Tím. Đĩa CD, váng dầu và bong bóng xà phòng cũng có màu cầu vồng, nhưng do một hiện tượng khác (giao thoa)." } }
  ];
  s["6.4"].extend = [
    { src: 0, icon: "📱", tag: { en: "Technology", vi: "Công nghệ" },
      q: { en: "How many colours can a modern screen really make?", vi: "Màn hình hiện nay thực ra tạo được bao nhiêu màu?" },
      a: { en: "Each pixel has tiny R, G and B lights, usually with 256 levels each (0–255). So 256 × 256 × 256 ≈ ==16.7 million== combinations.", vi: "Mỗi điểm ảnh có ba đèn nhỏ R, G, B, thường mỗi đèn có 256 mức (0–255). Vậy 256 × 256 × 256 ≈ 16.7 triệu tổ hợp." } },
    { src: 1, icon: "🖨️", tag: { en: "Printing", vi: "In ấn" },
      q: { en: "Why does a printer use cyan, magenta and yellow ink?", vi: "Vì sao máy in dùng mực lục lam, đỏ cánh sen, vàng?" },
      a: { en: "Inks mix by taking colours away. Printers use cyan, magenta and yellow (plus black, K) – ==the colours made by adding two primaries of light==.", vi: "Mực trộn màu bằng cách bớt màu. Máy in dùng lục lam, đỏ cánh sen, vàng (thêm đen K) – chính là các màu tạo ra khi cộng hai màu cơ bản của ánh sáng." } },
    { src: 2, icon: "🌿", tag: { en: "Plants", vi: "Thực vật" },
      q: { en: "Why are leaves green?", vi: "Vì sao lá cây màu xanh lục?" },
      a: { en: "Chlorophyll absorbs red and blue light strongly for photosynthesis and ==reflects much of the green==.", vi: "Diệp lục hấp thụ mạnh ánh sáng đỏ và lam để quang hợp, và phản xạ nhiều ánh sáng lục." } },
    { src: 3, icon: "👁️", tag: { en: "Your body", vi: "Cơ thể em" },
      q: { en: "Why are three primary colours enough for us?", vi: "Vì sao ba màu cơ bản là đủ với chúng ta?" },
      a: { en: "The retina has ==three kinds of cone cell==, most sensitive to red, green and blue light. The brain combines their signals into every colour we see.", vi: "Võng mạc có ba loại tế bào nón, nhạy nhất với ánh sáng đỏ, lục, lam. Não kết hợp tín hiệu của chúng thành mọi màu ta thấy." } }
  ];
  s["6.5"].extend = [
    { src: 0, icon: "🌌", tag: { en: "New numbers", vi: "Số liệu mới" },
      q: { en: "Do scientists still think the Milky Way has 250 million stars?", vi: "Các nhà khoa học có còn cho rằng Ngân Hà có 250 triệu sao?" },
      a: { en: "Modern estimates say ==100 to 400 thousand million stars==, far more than the book's figure. The galaxy is about 100 000 light-years across; the Sun is about 26 000 light-years from the centre.", vi: "Ước tính hiện đại là 100 đến 400 tỉ ngôi sao, nhiều hơn hẳn số trong sách. Ngân Hà rộng khoảng 100 000 năm ánh sáng; Mặt Trời cách tâm khoảng 26 000 năm ánh sáng." } },
    { src: 1, icon: "📏", tag: { en: "Units", vi: "Đơn vị" },
      q: { en: "What is a light-year?", vi: "Năm ánh sáng là gì?" },
      a: { en: "The distance light travels in one year: about 9 460 000 000 000 km. Astronomers use it because ==kilometres are far too small== for distances between stars.", vi: "Quãng đường ánh sáng đi trong một năm: khoảng 9 460 000 000 000 km. Các nhà thiên văn dùng nó vì km quá nhỏ cho khoảng cách giữa các ngôi sao." } },
    { src: 2, icon: "🏔️", tag: { en: "Vietnam", vi: "Việt Nam" },
      q: { en: "Where in Vietnam can you see the Milky Way well?", vi: "Ở Việt Nam ngắm Ngân Hà rõ ở đâu?" },
      a: { en: "In the story of Ngưu Lang and Chức Nữ it is the 'silver river' between them. See it on clear summer nights in ==dark mountain places== such as Tà Xùa or Mộc Châu.", vi: "Trong truyện Ngưu Lang – Chức Nữ, đó là 'sông Ngân' ngăn cách hai người. Hãy ngắm vào đêm hè quang mây ở vùng núi tối như Tà Xùa hay Mộc Châu." } },
    { src: 3, icon: "🔭", tag: { en: "Neighbours", vi: "Hàng xóm" },
      q: { en: "Can you see another galaxy with your own eyes?", vi: "Có thể thấy thiên hà khác bằng mắt thường không?" },
      a: { en: "Yes: the Andromeda Galaxy, the nearest large spiral, about 2.5 million light-years away. From a very dark place it looks like ==a faint smudge==.", vi: "Có: thiên hà Tiên Nữ, thiên hà xoắn ốc lớn gần nhất, cách khoảng 2.5 triệu năm ánh sáng. Ở nơi rất tối nó trông như một đốm mờ." } }
  ];
  s["6.6"].extend = [
    { src: 0, icon: "🪐", tag: { en: "Names", vi: "Tên gọi" },
      q: { en: "Is Ceres still called an asteroid?", vi: "Ceres có còn được gọi là tiểu hành tinh?" },
      a: { en: "Since 2006 Ceres has also been classed as a ==dwarf planet==, like Pluto.", vi: "Từ năm 2006, Ceres còn được xếp là hành tinh lùn, giống Diêm Vương Tinh." } },
    { src: 1, icon: "🌠", tag: { en: "Sky watching", vi: "Ngắm trời" },
      q: { en: "What is the difference between a meteor and a meteorite?", vi: "Sao băng và thiên thạch khác nhau thế nào?" },
      a: { en: "A meteor is a small rock burning brightly as it rushes through the air; a piece that reaches the ground is a ==meteorite==. The Geminids (mid-December) are easy to see from Vietnam.", vi: "Sao băng là mẩu đá nhỏ cháy sáng khi lao qua khí quyển; mảnh rơi tới mặt đất là thiên thạch. Mưa sao băng Song Tử (giữa tháng 12) dễ thấy ở Việt Nam." } },
    { src: 2, icon: "🚀", tag: { en: "Space missions", vi: "Sứ mệnh" },
      q: { en: "Have samples from asteroids reached Earth?", vi: "Mẫu đá từ tiểu hành tinh đã về tới Trái Đất chưa?" },
      a: { en: "Yes. Japan's Hayabusa brought Itokawa grains home in 2010; Hayabusa2 returned samples of Ryugu (2020) and OSIRIS-REx ==samples of Bennu (2023)==.", vi: "Rồi. Tàu Hayabusa của Nhật đưa hạt đá Itokawa về năm 2010; Hayabusa2 mang mẫu Ryugu (2020) và OSIRIS-REx mang mẫu Bennu (2023)." } },
    { src: 3, icon: "🦖", tag: { en: "History", vi: "Lịch sử" },
      q: { en: "Did an asteroid really wipe out the dinosaurs?", vi: "Có thật một tiểu hành tinh xoá sổ khủng long?" },
      a: { en: "About 66 million years ago a rock about 10 km wide hit what is now Yucatán, Mexico, helping to ==end the dinosaurs==. Today scientists track asteroids whose orbits pass near Earth.", vi: "Khoảng 66 triệu năm trước, một khối đá rộng khoảng 10 km va vào vùng Yucatán (Mexico) ngày nay, góp phần làm khủng long tuyệt chủng. Ngày nay các nhà khoa học theo dõi các tiểu hành tinh có quỹ đạo gần Trái Đất." } }
  ];
})((window.GAME_PAGE || []).find(function (p) { return p.book === "s8" && p.unit === 6; }));

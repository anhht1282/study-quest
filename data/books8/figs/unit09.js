// 📖 Book figures of Unit 9 "Magnetism" (Science Learner's Book 8, pages 293–320), redrawn and played step by step.
// Every label and number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
(function () {
  var RED = "#d9534f", BLUE = "#2a7bd6", COPPER = "#c8742f", GREEN = "#5fae5b", WHITE = "#ffffff";
  function r2(n) { return Math.round(n * 100) / 100; }
  function P(x, y) { return [r2(x), r2(y)]; }
  function bz(p, t) {
    var u = 1 - t;
    return [0, 1].map(function (k) { return u * u * u * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t * t * t * p[3][k]; });
  }
  function bzd(p, t) {
    var u = 1 - t;
    return [0, 1].map(function (k) { return 3 * u * u * (p[1][k] - p[0][k]) + 6 * u * t * (p[2][k] - p[1][k]) + 3 * t * t * (p[3][k] - p[2][k]); });
  }
  // a field line (cubic Bézier p0→p3) drawn as a curve
  function line(p, color) {
    var pts = [];
    for (var i = 0; i <= 20; i++) { var q = bz(p, i / 20); pts.push(P(q[0], q[1])); }
    return { curve: { pts: pts, color: color || "a" } };
  }
  // its arrow, half-way along, pointing from p0 towards p3
  function head(p, color, t) {
    var m = bz(p, t == null ? 0.5 : t), d = bzd(p, t == null ? 0.5 : t), l = Math.hypot(d[0], d[1]), u = [d[0] / l * 0.16, d[1] / l * 0.16];
    return { arrow: { from: P(m[0] - u[0], m[1] - u[1]), to: P(m[0] + u[0], m[1] + u[1]), color: color || "a" } };
  }
  // a straight field line with its arrow in the middle
  function sline(a, b, color) {
    var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l * 0.16, (b[1] - a[1]) / l * 0.16];
    return [{ seg: { from: P(a[0], a[1]), to: P(b[0], b[1]), color: color || "a", width: 1.6 } },
      { arrow: { from: P(mx - u[0], my - u[1]), to: P(mx + u[0], my + u[1]), color: color || "a" } }];
  }
  // a bar magnet lying flat from x0 to x1, y0 to y1; left = the pole on the left
  function magnet(x0, x1, y0, y1, left) {
    var m = (x0 + x1) / 2, right = left === "N" ? "S" : "N", col = function (p) { return p === "N" ? RED : BLUE; };
    return [{ rect: { from: P(x0, y0), to: P(m, y1), fill: col(left), solid: true, color: col(left) } },
      { rect: { from: P(m, y0), to: P(x1, y1), fill: col(right), solid: true, color: col(right) } },
      { note: { at: P((x0 + m) / 2, (y0 + y1) / 2 - 0.05), text: left, color: "a" } },
      { note: { at: P((m + x1) / 2, (y0 + y1) / 2 - 0.05), text: right, color: "a" } }];
  }
  function magnetV(x0, x1, y0, y1, top) {
    var m = (y0 + y1) / 2, bot = top === "N" ? "S" : "N", col = function (p) { return p === "N" ? RED : BLUE; };
    return [{ rect: { from: P(x0, m), to: P(x1, y1), fill: col(top), solid: true, color: col(top) } },
      { rect: { from: P(x0, y0), to: P(x1, m), fill: col(bot), solid: true, color: col(bot) } },
      { note: { at: P((x0 + x1) / 2, (m + y1) / 2 - 0.05), text: top, color: "a" } },
      { note: { at: P((x0 + x1) / 2, (y0 + m) / 2 - 0.05), text: bot, color: "a" } }];
  }
  function clip(x, y) { return [{ rect: { from: P(x - 0.3, y - 0.12), to: P(x + 0.3, y + 0.12), color: "h" } }, { rect: { from: P(x - 0.18, y - 0.05), to: P(x + 0.18, y + 0.05), color: "h" } }]; }
  function cat() { return [].concat.apply([], arguments); }
  // the loops of a bar magnet lying flat (N on the left unless nRight), above and below it
  function loops(xL, xR, yTop, yBot, n, spread, rise, nRight, only) {
    var mid = (xL + xR) / 2, L = [], H = [];
    for (var k = 1; k <= n; k++) {
      var a0 = mid - 0.12 - (mid - xL - 0.35) * k / n, a3 = mid + 0.12 + (xR - mid - 0.35) * k / n;
      [[yTop, 1], [yBot, -1]].forEach(function (s) {
        if (only && only !== s[1]) return;
        var p = [[a0, s[0]], [a0 - spread * k, s[0] + s[1] * rise * k], [a3 + spread * k, s[0] + s[1] * rise * k], [a3, s[0]]];
        if (nRight) p.reverse();
        L.push(line(p)); H.push(head(p));
      });
    }
    return { lines: L, heads: H };
  }

  // ---- 9.1 the field lines of a bar magnet (page 295) ----
  var bar = loops(3.5, 6.5, 3.35, 2.65, 3, 0.55, 0.85);
  var barEnds = cat(sline([3.5, 3], [1.0, 3]), sline([3.5, 3.2], [1.3, 4.4]), sline([3.5, 2.8], [1.3, 1.6]),
    sline([9.0, 3], [6.5, 3]), sline([8.7, 4.4], [6.5, 3.2]), sline([8.7, 1.6], [6.5, 2.8]));

  // ---- 9.1 compasses along a field line (page 295) ----
  var cLoops = [], cHeads = [], outer;
  for (var k = 1; k <= 3; k++) {
    var cp = [[5 - 0.9 * k, 1.2], [5 - 0.9 * k - 0.5 * k, 1.2 + 1.15 * k], [5 + 0.9 * k + 0.5 * k, 1.2 + 1.15 * k], [5 + 0.9 * k, 1.2]];
    cLoops.push(line(cp)); cHeads.push(head(cp, "a", k === 3 ? 0.4 : 0.5)); outer = cp;
  }
  var cBodies = [], cNeedles = [];
  [0.1, 0.3, 0.5, 0.7, 0.9].forEach(function (t) {
    var m = bz(outer, t), d = bzd(outer, t), l = Math.hypot(d[0], d[1]), u = [d[0] / l, d[1] / l];
    cBodies.push({ circle: { at: P(m[0], m[1]), r: 0.32, fill: WHITE, solid: true, color: "a" } });
    cNeedles.push({ seg: { from: P(m[0] - u[0] * 0.24, m[1] - u[1] * 0.24), to: P(m[0], m[1]), color: "a", width: 3 } });
    cNeedles.push({ arrow: { from: P(m[0], m[1]), to: P(m[0] + u[0] * 0.24, m[1] + u[1] * 0.24), color: RED } });
  });

  // ---- 9.1 two magnets (page 296) ----
  var topA = loops(0.5, 3.0, 5.2, 4.6, 2, 0.25, 0.4, true), topB = loops(7.0, 9.5, 5.2, 4.6, 2, 0.25, 0.4, true);
  var between = [[[3.0, 5.05], [4.2, 5.75], [5.8, 5.75], [7.0, 5.05]], [[3.0, 4.75], [4.2, 4.05], [5.8, 4.05], [7.0, 4.75]]];
  var botA = loops(0.5, 3.0, 2.0, 1.4, 2, 0.25, 0.4, true), botB = loops(7.0, 9.5, 2.0, 1.4, 2, 0.25, 0.4, false);
  var apart = [[[3.0, 1.85], [3.9, 1.95], [4.4, 2.5], [4.5, 3.1]], [[3.0, 1.55], [3.9, 1.45], [4.4, 0.9], [4.5, 0.3]],
    [[7.0, 1.85], [6.1, 1.95], [5.6, 2.5], [5.5, 3.1]], [[7.0, 1.55], [6.1, 1.45], [5.6, 0.9], [5.5, 0.3]]];

  // ---- 9.2 the Earth and a bar magnet (page 302) ----
  function earthLoops(cx, w, bottom, top, s1, s2) {
    var L = [], H = [];
    [1, 2].forEach(function (k) {
      [-1, 1].forEach(function (sg) {
        var x0 = cx + sg * w, p = [[x0, bottom], [x0 + sg * s1 * k, bottom - s2 * k], [x0 + sg * s1 * k, top + s2 * k], [x0, top]];
        L.push(line(p)); H.push(head(p));
      });
    });
    return { lines: L, heads: H };
  }
  var earth = earthLoops(3, 0.5, 2.55, 4.45, 1.1, 0.9), barE = earthLoops(7.6, 0.2, 2.7, 4.3, 0.95, 0.8);

  // ---- 9.4 small circuits: cell on top, open switch on the right, coil on a core at the bottom (pages 312–313) ----
  function circuit(x, y, w, hgt, turns, coreText, coilText) {
    var cx = x + w / 2, top = y + hgt, bot = y + 0.3, ops = [];
    ops.push({ seg: { from: P(x, top), to: P(cx - 0.1, top), color: "a", width: 2 } }, { seg: { from: P(cx + 0.1, top), to: P(x + w, top), color: "a", width: 2 } },
      { seg: { from: P(cx - 0.1, top - 0.15), to: P(cx - 0.1, top + 0.15), color: "a", width: 5 } }, { seg: { from: P(cx + 0.1, top - 0.32), to: P(cx + 0.1, top + 0.32), color: "a", width: 2 } });
    ops.push({ seg: { from: P(x + w, top), to: P(x + w, y + hgt * 0.62), color: "a", width: 2 } }, { circle: { at: P(x + w, y + hgt * 0.58), r: 0.05, color: "a" } },
      { seg: { from: P(x + w + 0.03, y + hgt * 0.55), to: P(x + w + 0.3, y + hgt * 0.36), color: "a", width: 2 } }, { circle: { at: P(x + w, y + hgt * 0.36), r: 0.05, color: "a" } },
      { seg: { from: P(x + w, y + hgt * 0.32), to: P(x + w, bot), color: "a", width: 2 } });
    var c0 = x + w * 0.28, c1 = x + w * 0.72;
    ops.push({ seg: { from: P(x + w, bot), to: P(c1, bot), color: "a", width: 2 } }, { rect: { from: P(c0, bot - 0.18), to: P(c1, bot + 0.18), color: "a" } },
      { seg: { from: P(c0, bot), to: P(x, bot), color: "a", width: 2 } }, { seg: { from: P(x, bot), to: P(x, top), color: "a", width: 2 } });
    for (var i = 0; i < turns; i++) { var tx = c0 + 0.12 + i * (c1 - c0 - 0.24) / (turns - 1); ops.push({ seg: { from: P(tx - 0.03, bot - 0.27), to: P(tx + 0.03, bot + 0.27), color: COPPER, width: 1.6 } }); }
    if (coilText) ops.push({ note: { at: P(cx, bot + 0.62), text: coilText } });
    if (coreText) ops.push({ note: { at: P(cx, bot + 0.62), text: coreText } });
    return ops;
  }

  window.GAME_BOOKFIGS.push(
    // ---- 9.1 Magnetic fields ----
    {
      book: "s8", unit: 9, sec: "9.1", at: 2, page: 294,
      title: { vi: "Ghim giấy ở trong hay ở ngoài từ trường", en: "A paperclip inside or outside the magnetic field" },
      graph: { x: [0, 10], y: [0, 4], plain: true, equal: true, h: 208 },
      steps: [
        { say: { vi: "Một nam châm thẳng có hai cực, ghi bằng chữ S và N. Ở xa bên phải là một chiếc ghim giấy làm bằng thép – một vật liệu có từ tính.", en: "A bar magnet with its two poles marked S and N. Far away on the right is a paperclip made of steel – a magnetic material." },
          show: cat(magnet(0.6, 3.6, 1.6, 2.4, "S"), [{ note: { at: [2.1, 1.2], text: "magnet" } }], clip(8.6, 2), [{ note: { at: [8.6, 2.6], text: "paperclip" } }]) },
        { say: { vi: "Vùng quanh nam châm, nơi phát hiện được tác dụng của nam châm, gọi là từ trường. Mọi nam châm đều có từ trường bao quanh.", en: "The area around the magnet where its effects can be detected is its magnetic field. A magnetic field surrounds every magnet." },
          show: [{ curve: { pts: (function () { var a = []; for (var i = 0; i <= 36; i++) { var t = i / 36 * 2 * Math.PI; a.push(P(2.1 + 1.95 * Math.cos(t), 2 + 1.45 * Math.sin(t))); } return a; })(), color: "g", dash: true } },
            { note: { at: [2.1, 3.7], text: "magnetic field", color: "g" } }] },
        { say: { vi: "Chiếc ghim đang ở ngoài từ trường, nên nó không bị hút.", en: "The paperclip is outside the magnetic field, so it is not attracted." },
          show: [{ note: { at: [8.4, 1.35], text: "outside the field:", color: "b" } }, { note: { at: [8.4, 0.95], text: "not attracted", color: "b" } }] },
        { say: { vi: "Dịch ghim lại gần một cực. Khi ghim đi vào từ trường, nó bị hút về phía nam châm.", en: "Move the paperclip close to a pole. Once it is inside the magnetic field, it is attracted to the magnet." },
          show: cat([{ arrow: { from: [7.9, 2], to: [5.2, 2], color: "h" } }], clip(4.5, 2), [{ arrow: { from: [4.1, 2], to: [3.7, 2], color: RED } }, { note: { at: [4.55, 1.5], text: "attracted", color: "b" } }]) },
        { say: { vi: "Từ trường của nam châm mạnh nhất ở hai cực.", en: "The magnetic field of a magnet is strongest at the poles." },
          show: [{ mark: { at: [0.6, 2] } }, { mark: { at: [3.6, 2] } }, { note: { at: [2.1, 0.35], text: "strongest at the poles", color: "b" } }] }
      ]
    },
    {
      book: "s8", unit: 9, sec: "9.1", at: 4, page: 295,
      title: { vi: "Vẽ đường sức từ quanh nam châm thẳng theo bốn quy tắc", en: "Drawing the magnetic field lines of a bar magnet with the four rules" },
      graph: { x: [0, 10], y: [0, 6], plain: true, equal: true, h: 312 },
      steps: [
        { say: { vi: "Một nam châm thẳng: cực Bắc (N) bên trái, cực Nam (S) bên phải.", en: "A bar magnet: north pole (N) on the left, south pole (S) on the right." },
          show: magnet(3.5, 6.5, 2.65, 3.35, "N") },
        { say: { vi: "Quy tắc 1: đường sức nối hai cực khác tên. Các đường đi ra từ cực N, vòng qua hai bên rồi đi vào cực S.", en: "Rule 1: field lines join opposite poles. They leave the N pole, curve round both sides and go into the S pole." },
          show: bar.lines },
        { say: { vi: "Quy tắc 2: mũi tên trên đường sức chỉ từ N sang S.", en: "Rule 2: the arrows on the lines point from N to S." },
          show: bar.heads.concat([{ calc: "arrows: N → S" }]) },
        { say: { vi: "Ở mỗi đầu còn có những đường sức chạy thẳng ra xa: đi ra khỏi N và đi vào S. Quy tắc 3 và 4: các đường sức không được chạm nhau và không được cắt nhau.", en: "At each end, more lines run straight out: away from N and into S. Rules 3 and 4: the lines must not touch and must not cross each other." },
          show: barEnds.concat([{ note: { at: [5, 5.75], text: "lines never touch or cross", color: "b" } }]) },
        { say: { vi: "Đường sức sít nhau nhất ở hai cực – đó là nơi từ trường mạnh nhất.", en: "The lines are closest together at the poles – that is where the field is strongest." },
          show: [{ mark: { at: [3.5, 3] } }, { mark: { at: [6.5, 3] } }, { calc: "closest lines → strongest field" }] }
      ]
    },
    {
      book: "s8", unit: 9, sec: "9.1", at: 7, page: 295,
      title: { vi: "Năm la bàn nhỏ chỉ theo đường sức từ", en: "Five small compasses point along the field lines" },
      graph: { x: [0, 10], y: [0, 5.4], plain: true, equal: true, h: 281 },
      steps: [
        { say: { vi: "Nam châm thẳng với cực N bên trái, cực S bên phải, và các đường sức phía trên nó, mũi tên chỉ từ N sang S.", en: "A bar magnet with N on the left and S on the right, and its field lines above it, arrows pointing from N to S." },
          show: cat(magnet(2, 8, 0.4, 1.2, "N"), cLoops, cHeads) },
        { say: { vi: "Đặt năm la bàn nhỏ dọc theo đường sức ngoài cùng.", en: "Put five small compasses along the outer field line." },
          show: cBodies },
        { say: { vi: "Mỗi kim la bàn quay tới khi nằm dọc theo đường sức, đầu kim (màu đỏ) chỉ theo chiều mũi tên của đường sức.", en: "Each needle turns until it lies along the field line, its tip (red) pointing the same way as the arrows on the line." },
          show: cNeedles },
        { say: { vi: "Vậy nhìn đường sức là biết la bàn sẽ chỉ hướng nào: trong từ trường, la bàn chỉ theo hướng của đường sức.", en: "So the field lines tell you which way a compass will point: in a magnetic field, a compass points in the direction of the lines." },
          show: [{ note: { at: [5, 5.05], text: "a compass points along the field lines", color: "b" } }] }
      ]
    },
    {
      book: "s8", unit: 9, sec: "9.1", at: 8, page: 296,
      title: { vi: "Từ trường giữa hai nam châm: hút nhau và đẩy nhau", en: "The field between two magnets: attracting and repelling" },
      graph: { x: [0, 10], y: [0, 6.6], plain: true, equal: true, h: 343 },
      steps: [
        { say: { vi: "Lực giữa hai nam châm: hai cực Bắc đẩy nhau, hai cực Nam đẩy nhau, một cực Bắc và một cực Nam hút nhau. Các lực này do từ trường của mỗi nam châm gây ra.", en: "Forces between two magnets: two north poles repel, two south poles repel, a north and a south pole attract. These forces come from the field of each magnet." },
          show: [{ calc: "N and N: repel  ·  S and S: repel  ·  N and S: attract" }] },
        { say: { vi: "Hai nam châm đặt sao cho hai cực khác tên đối diện nhau: cực N của nam châm trái hướng vào cực S của nam châm phải.", en: "Two magnets with opposite poles facing: the N pole of the left magnet faces the S pole of the right magnet." },
          show: cat(magnet(0.5, 3.0, 4.6, 5.2, "S"), magnet(7.0, 9.5, 4.6, 5.2, "S"), topA.lines, topA.heads, topB.lines, topB.heads) },
        { say: { vi: "Các đường sức ở khoảng giữa hai nam châm đều chỉ cùng một chiều. Điều đó nghĩa là giữa hai nam châm có lực hút.", en: "The field lines between the two magnets all point in the same direction. This means there is a force of attraction between them." },
          show: cat(sline([3.0, 4.9], [7.0, 4.9]), [line(between[0]), head(between[0]), line(between[1]), head(between[1])], [{ note: { at: [5, 6.25], text: "attract", color: "b" } }]) },
        { say: { vi: "Bây giờ đặt hai cực cùng tên đối diện nhau: hai cực N.", en: "Now put like poles facing each other: two N poles." },
          show: cat(magnet(0.5, 3.0, 1.4, 2.0, "S"), magnet(7.0, 9.5, 1.4, 2.0, "N"), botA.lines, botA.heads, botB.lines, botB.heads) },
        { say: { vi: "Các đường sức ở khoảng ngay giữa hai nam châm chỉ ngược chiều nhau và bị đẩy lệch lên, xuống. Hai nam châm đẩy nhau – chúng cố đi xa nhau.", en: "The field lines in the space directly between the magnets point in opposite directions and bend away up and down. The magnets repel – they try to move apart." },
          show: cat(sline([3.0, 1.7], [4.55, 1.7]), sline([7.0, 1.7], [5.45, 1.7]),
            apart.map(function (p) { return line(p); }), apart.map(function (p) { return head(p); }), [{ note: { at: [5, 3.35], text: "repel", color: "b" } }]) }
      ]
    },
    {
      book: "s8", unit: 9, sec: "9.1", at: 10, page: 298,
      title: { vi: "Tư duy như nhà khoa học: phát hiện từ trường bằng ghim giấy và thước", en: "Think like a scientist: detecting a magnetic field with a paperclip and a ruler" },
      graph: { x: [0, 10], y: [0, 4], plain: true, equal: true, h: 208 },
      steps: [
        { say: { vi: "Đặt nam châm thẳng trên một mặt phẳng nhẵn.", en: "Set a bar magnet on a smooth surface." },
          show: cat(magnet(0.2, 2.4, 1.0, 1.6, "S"), [{ note: { at: [1.3, 0.6], text: "bar magnet" } }]) },
        { say: { vi: "Đặt thước kẻ (chia cm) bắt đầu từ cực của nam châm.", en: "Put a ruler (in cm) starting at the pole of the magnet." },
          show: (function () {
            var o = [{ rect: { from: [2.4, 2.0], to: [9.7, 2.75], color: "a" } }, { note: { at: [9.6, 2.9], text: "cm", anchor: "end" } }];
            for (var i = 0; i <= 15; i++) { var x = r2(2.55 + i * 0.45); o.push({ seg: { from: [x, 2.0], to: [x, 2.18], color: "a", width: 1 } }); if (i % 3 === 0) o.push({ note: { at: [x, 2.4], text: String(i) } }); }
            return o.concat([{ note: { at: [6, 3.2], text: "ruler" } }]);
          })() },
        { say: { vi: "Đặt một ghim giấy ở đầu kia của thước. Ghi lại cực N hay cực S đang hướng về phía ghim – ở đây là cực N.", en: "Put a paperclip at the far end of the ruler. Record whether the N or the S pole faces the paperclip – here it is the N pole." },
          show: cat(clip(9.25, 1.3), [{ note: { at: [9.25, 0.75], text: "paperclip" } }, { mark: { at: [2.4, 1.3] } }]) },
        { say: { vi: "Đẩy ghim thật chậm về phía cực của nam châm.", en: "Slowly move the paperclip towards the pole of the magnet." },
          show: [{ arrow: { from: [8.8, 1.3], to: [6.6, 1.3], color: RED } }, { note: { at: [7.7, 1.7], text: "slowly", color: "b" } }] },
        { say: { vi: "Khi ghim bắt đầu bị hút, ghi khoảng cách từ cực tới ghim. Gọi giá trị này là d (distance – khoảng cách).", en: "When the paperclip becomes attracted, record its distance from the pole. Call this value d, for distance." },
          show: [{ seg: { from: [2.4, 0.35], to: [5.8, 0.35], color: "b", width: 2 } }, { seg: { from: [2.4, 0.2], to: [2.4, 0.5], color: "b", width: 2 } }, { seg: { from: [5.8, 0.2], to: [5.8, 0.5], color: "b", width: 2 } }, { note: { at: [4.1, 0.65], text: "d", color: "b" } }] },
        { say: { vi: "Làm thêm hai lần nữa. Rồi xoay nam châm cho cực kia hướng về ghim và làm lại. Nếu còn thời gian, thử với những nam châm khác.", en: "Repeat two more times. Then turn the magnet round so the other pole faces the paperclip and repeat. If there is time, try other magnets." },
          show: [{ calc: "d: 3 times for N, 3 times for S" }] }
      ]
    },
    // ---- 9.2 The Earth as a giant magnet ----
    {
      book: "s8", unit: 9, sec: "9.2", at: 5, page: 302,
      title: { vi: "Từ trường Trái Đất giống từ trường của một nam châm thẳng", en: "The Earth's magnetic field is like that of a bar magnet" },
      graph: { x: [0, 10], y: [0, 7], plain: true, equal: true, h: 364 },
      steps: [
        { say: { vi: "Trái Đất quay quanh một trục tưởng tượng gọi là trục quay. Trục quay đi qua cực Bắc địa lí và cực Nam địa lí.", en: "The Earth spins around an imaginary line called the spin axis. The axis passes through geographic north and geographic south." },
          show: [{ circle: { at: [3, 3.5], r: 1.1, fill: "g", color: "g" } }, { seg: { from: [3, 0.55], to: [3, 6.45], color: "a", dash: true, width: 1.4 } },
            { note: { at: [3, 6.75], text: "geographic north" } }, { note: { at: [3, 0.25], text: "geographic south" } }, { note: { at: [3.25, 5.9], text: "spin axis", anchor: "start" } }] },
        { say: { vi: "Đường sức từ quanh Trái Đất có hình dạng giống quanh một nam châm thẳng.", en: "The magnetic field lines around the Earth have the same shape as those around a bar magnet." },
          show: earth.lines.concat(sline([2.65, 5.7], [2.85, 4.6]).slice(0, 1), sline([3.35, 5.7], [3.15, 4.6]).slice(0, 1), sline([2.85, 2.4], [2.65, 1.3]).slice(0, 1), sline([3.15, 2.4], [3.35, 1.3]).slice(0, 1)) },
        { say: { vi: "Để ý: các đường sức quanh Trái Đất chỉ về phía cực Bắc của Trái Đất.", en: "Notice: the field lines around the Earth point towards the Earth's north pole." },
          show: earth.heads.concat(sline([2.65, 5.7], [2.85, 4.6]).slice(1), sline([3.35, 5.7], [3.15, 4.6]).slice(1), sline([2.85, 2.4], [2.65, 1.3]).slice(1), sline([3.15, 2.4], [3.35, 1.3]).slice(1)) },
        { say: { vi: "So sánh với một nam châm thẳng dựng đứng: đường sức đi ra từ cực N và đi vào cực S – hình dạng giống hệt.", en: "Compare a bar magnet standing upright: the lines leave its N pole and go into its S pole – the same shape." },
          show: cat(magnetV(7.3, 7.9, 2.7, 4.3, "S"), barE.lines, barE.heads, sline([7.45, 5.5], [7.5, 4.3]), sline([7.75, 5.5], [7.7, 4.3]), sline([7.5, 2.7], [7.45, 1.5]), sline([7.7, 2.7], [7.75, 1.5])) },
        { say: { vi: "Đường sức luôn chỉ từ N sang S (bài 9.1). Ở Trái Đất, đường sức chỉ vào phía cực Bắc, nên cực Bắc của Trái Đất thực ra là một cực Nam từ.", en: "Field lines always point from N to S (Topic 9.1). On the Earth they point into the north, so the Earth's north pole is really a magnetic south pole." },
          show: [{ note: { at: [4.4, 5.15], text: "a magnetic south pole", anchor: "start", color: "b" } }, { calc: "field lines point N → S" }] }
      ]
    },
    {
      book: "s8", unit: 9, sec: "9.2", at: 9, page: 303,
      title: { vi: "Số trên đường băng sân bay: hướng so với bắc từ", en: "Airport runway numbers: the direction from magnetic north" },
      graph: { x: [0, 10], y: [0, 6], plain: true, equal: true, h: 312 },
      steps: [
        { say: { vi: "Mũi tên chỉ hướng bắc từ – hướng mà kim la bàn chỉ về.", en: "The arrow shows the direction of magnetic north – where a compass needle points." },
          show: [{ arrow: { from: [5, 3], to: [5, 5.5], color: "g" } }, { note: { at: [5, 5.8], text: "magnetic north", color: "g" } }] },
        { say: { vi: "Một đường băng có số 23 sơn ở đầu.", en: "A runway has the number 23 painted at its end." },
          show: [{ seg: { from: [5, 3], to: [3.09, 1.39], color: "h", width: 14 } }, { note: { at: [2.6, 1.0], text: "23", big: true } }] },
        { say: { vi: "Số 23 là viết tắt của 230: hướng của đường băng lệch 230° so với hướng bắc từ.", en: "23 is short for 230: the runway points 230° away from the direction of magnetic north." },
          show: [{ arc: { at: [5, 3], from: 220, to: 450, r: 40, label: "230°" } }, { calc: "23 → 230° from magnetic north" }] },
        { say: { vi: "Cực Bắc từ dịch chuyển khoảng 60 km mỗi năm, nên thỉnh thoảng các số trên đường băng phải được đổi.", en: "Magnetic north moves about 60 km per year, so the runway numbers sometimes have to be changed." },
          show: [{ calc: "magnetic north moves about 60 km per year" }] }
      ]
    },
    // ---- 9.3 Electromagnets ----
    {
      book: "s8", unit: 9, sec: "9.3", at: 4, page: 307,
      title: { vi: "Nam châm điện đơn giản nhất: đinh sắt, cuộn dây và pin", en: "The simplest electromagnet: an iron nail, a coil and a cell" },
      graph: { x: [0, 10], y: [0, 5.4], plain: true, equal: true, h: 281 },
      steps: [
        { say: { vi: "Bắt đầu bằng một vật liệu có từ tính, ví dụ một chiếc đinh sắt. Vật liệu này sẽ là lõi.", en: "Start with a magnetic material such as an iron nail. This will be the core." },
          show: [{ seg: { from: [0.8, 3.9], to: [0.8, 4.7], color: "h", width: 6 } }, { rect: { from: [0.85, 4.2], to: [8.0, 4.4], fill: "h", solid: true, color: "h" } },
            { poly: { pts: [[8.0, 4.2], [8.7, 4.3], [8.0, 4.4]], fill: "h", solid: true, color: "h" } }, { note: { at: [8.6, 4.85], text: "iron nail (core)", anchor: "end" } }] },
        { say: { vi: "Quấn dây dẫn quanh đinh. Phần dây quấn quanh gọi là cuộn dây; vật liệu ở giữa cuộn dây gọi là lõi.", en: "Wrap a wire around the nail. The wrapped wire is called a coil; the material in the middle of the coil is the core." },
          show: (function () { var o = []; for (var x = 1.4; x <= 7.45; x += 0.3) o.push({ seg: { from: P(x - 0.08, 4.05), to: P(x + 0.08, 4.55), color: COPPER, width: 2 } }); return o.concat([{ note: { at: [4.4, 3.65], text: "wire coil" } }]); })() },
        { say: { vi: "Nối hai đầu cuộn dây với một pin. Khi dòng điện chạy qua cuộn dây, đinh sắt bị nhiễm từ và hút được ghim giấy.", en: "Join the two ends of the coil to a cell. When current passes through the coil, the iron nail becomes magnetised and attracts paperclips." },
          show: cat([{ seg: { from: [1.3, 4.05], to: [1.3, 1.2], color: COPPER, width: 2 } }, { seg: { from: [1.3, 1.2], to: [3.0, 1.2], color: COPPER, width: 2 } },
            { seg: { from: [7.5, 4.05], to: [7.5, 1.2], color: COPPER, width: 2 } }, { seg: { from: [7.5, 1.2], to: [6.6, 1.2], color: COPPER, width: 2 } },
            { rect: { from: [3.0, 0.8], to: [6.0, 1.6], fill: GREEN, solid: true, color: GREEN } }, { rect: { from: [6.0, 0.8], to: [6.6, 1.6], fill: BLUE, solid: true, color: BLUE } },
            { note: { at: [3.4, 1.15], text: "−", color: "a" } }, { note: { at: [6.3, 1.15], text: "+", color: "a" } }, { note: { at: [4.5, 2.0], text: "cell" } }, { note: { at: [7.7, 1.75], text: "wire", anchor: "start" } }],
            clip(9.1, 3.75), clip(9.2, 3.25), [{ note: { at: [9.1, 2.7], text: "attracted" } }]) },
        { say: { vi: "Khi ngắt dòng điện, vật liệu có từ tính mất gần hết từ tính.", en: "When the current is switched off, the magnetic material loses most of its magnetism." },
          show: [{ calc: "current on → the core is magnetised" }, { calc: "current off → it loses most of its magnetism" }] }
      ]
    },
    {
      book: "s8", unit: 9, sec: "9.3", at: 10, page: 309,
      title: { vi: "Hoạt động 9.3.1: lắp mạch nam châm điện", en: "Activity 9.3.1: building the electromagnet circuit" },
      graph: { x: [0, 10], y: [0, 6], plain: true, equal: true, h: 312 },
      steps: [
        { say: { vi: "Một chiếc đinh sắt lớn, dựng đứng, đầu nhọn quay xuống.", en: "A large iron nail, standing upright with its pointed end down." },
          show: [{ seg: { from: [2.0, 5.6], to: [3.0, 5.6], color: "h", width: 5 } }, { rect: { from: [2.42, 0.9], to: [2.58, 5.6], fill: "h", solid: true, color: "h" } },
            { poly: { pts: [[2.42, 0.9], [2.5, 0.45], [2.58, 0.9]], fill: "h", solid: true, color: "h" } }, { note: { at: [3.2, 5.85], text: "iron nail", anchor: "start" } }] },
        { say: { vi: "Quấn dây bọc cách điện thật chặt quanh đinh thành cuộn, dùng càng nhiều chiều dài của đinh càng tốt. Chỉ có lớp vỏ nhựa được chạm vào đinh.", en: "Wrap the insulated wire tightly around the nail to make a coil, along as much of the nail as you can. Only the plastic coating may touch the nail." },
          show: (function () { var o = []; for (var y = 1.3; y <= 4.95; y += 0.2) o.push({ seg: { from: P(2.22, y - 0.05), to: P(2.78, y + 0.08), color: COPPER, width: 2 } }); return o.concat([{ note: { at: [2.05, 3.3], text: "coil of", anchor: "end" } }, { note: { at: [2.05, 2.9], text: "insulated wire", anchor: "end" } }]); })() },
        { say: { vi: "Nối cuộn dây với một pin. Trên sơ đồ, pin được vẽ bằng kí hiệu mạch: một vạch dài và một vạch ngắn.", en: "Connect the coil to a cell. In the diagram the cell is drawn with its circuit symbol: a long line and a short line." },
          show: [{ seg: { from: [2.75, 5.0], to: [5.5, 5.0], color: "a", width: 2 } }, { seg: { from: [5.5, 4.6], to: [5.5, 5.4], color: "a", width: 2 } }, { seg: { from: [5.75, 4.8], to: [5.75, 5.2], color: "a", width: 5 } },
            { seg: { from: [5.75, 5.0], to: [8.5, 5.0], color: "a", width: 2 } }, { seg: { from: [8.5, 5.0], to: [8.5, 1.3], color: "a", width: 2 } }, { note: { at: [5.6, 4.25], text: "cell" } }] },
        { say: { vi: "Thêm một công tắc để bật và tắt nam châm điện.", en: "Add a switch so the electromagnet can be switched on and off." },
          show: [{ seg: { from: [8.5, 1.3], to: [7.0, 1.3], color: "a", width: 2 } }, { circle: { at: [6.93, 1.3], r: 0.07, color: "a" } }, { seg: { from: [6.88, 1.36], to: [6.2, 1.75], color: "a", width: 2 } },
            { circle: { at: [6.1, 1.3], r: 0.07, color: "a" } }, { seg: { from: [6.03, 1.3], to: [2.75, 1.3], color: "a", width: 2 } }, { note: { at: [6.5, 0.8], text: "switch" } }] },
        { say: { vi: "Đóng công tắc và thử xem đầu nhọn của đinh có hút được ghim giấy không. Chỉ bật nam châm điện trong thời gian ngắn nhất, nếu không pin sẽ nhanh hết.", en: "Close the switch and test whether the pointed end of the nail picks up paperclips. Switch on for the shortest possible time, or the cell will not last long." },
          show: cat([{ seg: { from: [6.15, 1.3], to: [6.88, 1.3], color: RED, width: 3 } }], clip(2.5, 0.22), [{ calc: "switch on only for a short time" }]) }
      ]
    },
    // ---- 9.4 Investigating electromagnets ----
    {
      book: "s8", unit: 9, sec: "9.4", at: 1, page: 312,
      title: { vi: "Ba cách làm nam châm điện mạnh hơn", en: "Three ways to increase the strength of an electromagnet" },
      graph: { x: [0, 10], y: [0, 3.6], plain: true, equal: true, h: 187 },
      grid: { rows: [["Way", "Change", "Keep the same"], ["1", "15 turns → 20 turns of wire", "current and core"], ["2", "more cells → more current", "turns and core"], ["3", "steel core → soft iron core", "turns and current"]],
        head: 1, hide: [[1, 1], [1, 2], [2, 1], [2, 2], [3, 1], [3, 2]] },
      steps: [
        { say: { vi: "Muốn có nam châm điện cần ba thứ: một cuộn dây, một lõi có từ tính bên trong cuộn dây, và dòng điện chạy trong cuộn dây. Ba thứ này cho ta ba yếu tố ảnh hưởng tới độ mạnh.", en: "An electromagnet needs three things: a coil of wire, a magnetic core inside the coil, and an electric current in the coil. These give the three factors that affect its strength." },
          show: circuit(2.5, 0.2, 5, 3.0, 15, null, "15 turns of wire").concat([{ note: { at: [8.1, 0.5], text: "steel core", anchor: "start" } }]) },
        { say: { vi: "Cách 1: tăng số vòng dây của cuộn – từ 15 vòng lên 20 vòng – giữ nguyên dòng điện và lõi.", en: "Way 1: increase the number of turns on the coil – from 15 turns to 20 turns – keeping the current and core the same." },
          show: [{ reveal: [[1, 1], [1, 2]] }, { hl: [[1, 1]] }] },
        { say: { vi: "Cách 2: dùng thêm pin để tăng dòng điện, giữ nguyên số vòng dây và lõi.", en: "Way 2: use more cells to increase the current, keeping the number of turns and the core the same." },
          show: [{ reveal: [[2, 1], [2, 2]] }, { hl: [[2, 1]] }] },
        { say: { vi: "Cách 3: dùng lõi sắt non thay cho lõi thép, giữ nguyên số vòng dây và dòng điện.", en: "Way 3: use a soft iron core in place of a steel core, keeping the number of turns and the current the same." },
          show: [{ reveal: [[3, 1], [3, 2]] }, { hl: [[3, 1]] }] },
        { say: { vi: "Mỗi lần chỉ thay đổi một yếu tố, giữ nguyên hai yếu tố còn lại.", en: "Each time, only one factor changes and the other two stay the same." },
          show: [{ calc: "change one factor, keep the other two the same" }] }
      ]
    },
    {
      book: "s8", unit: 9, sec: "9.4", at: 4, page: 313,
      title: { vi: "Câu hỏi 3: bốn nam châm điện chỉ khác nhau ở lõi", en: "Question 3: four electromagnets that differ only in the core" },
      graph: { x: [0, 10], y: [0, 6.4], plain: true, equal: true, h: 333 },
      steps: [
        { say: { vi: "Hai nam châm điện đầu tiên: lõi bằng cao su (A) và lõi bằng gỗ (B).", en: "The first two electromagnets: a rubber core (A) and a wood core (B)." },
          show: circuit(0.4, 3.6, 3.8, 2.2, 13, "rubber").concat(circuit(5.4, 3.6, 3.8, 2.2, 13, "wood"), [{ note: { at: [2.3, 3.3], text: "A", big: true, color: "b" } }, { note: { at: [7.3, 3.3], text: "B", big: true, color: "b" } }]) },
        { say: { vi: "Hai nam châm điện còn lại: lõi bằng nickel (C) và lõi bằng nhôm (D).", en: "The other two: a nickel core (C) and an aluminium core (D)." },
          show: circuit(0.4, 0.5, 3.8, 2.2, 13, "nickel").concat(circuit(5.4, 0.5, 3.8, 2.2, 13, "aluminium"), [{ note: { at: [2.3, 0.2], text: "C", big: true, color: "b" } }, { note: { at: [7.3, 0.2], text: "D", big: true, color: "b" } }]) },
        { say: { vi: "Cả bốn có cùng dòng điện và cùng số vòng dây. Chỉ vật liệu làm lõi là khác nhau.", en: "All four have the same current and the same number of turns in the coil. Only the material of the core is different." },
          show: [{ calc: "same current · same turns · different core" }] },
        { say: { vi: "Sơ đồ nào sẽ cho nam châm điện mạnh nhất? Hãy tự trả lời bằng một chữ cái.", en: "Which of the circuit diagrams will make the strongest electromagnet? Answer with one letter yourself." },
          show: [{ calc: "Which is the strongest? Write one letter." }] }
      ]
    }
  );
})();

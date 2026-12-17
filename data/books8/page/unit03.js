// 📖 Book pages — Unit 3 Forces and energy (Science 8). Format: BOOKPAGE_GUIDE.md
// Our own wording of Learner's Book pages 68–125; diagrams drawn for this game after the book's labelled diagrams,
// force diagrams, tables and graphs (English labels, data-vi on every label).
(function () {
  // ---------- small SVG helpers (plain shapes; every label is <text data-vi>) ----------
  var INK = "stroke=\"currentColor\"";
  var RED = "#d9483b", BLUE = "#2b7bd6", GREEN = "#2f9e44", GOLD = "#e0a800", GREY = "#868e96", BROWN = "#a0703c", ORANGE = "#e8590c", VIOLET = "#7048e8";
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
      t(tx, ty, en, vi, { a: anchor });
  }
  // an arrow with a filled head (forces are red unless another colour is given)
  function arr(x1, y1, x2, y2, col, w) {
    col = col || RED; w = w || 2;
    var a = Math.atan2(y2 - y1, x2 - x1), L = 7 + w, W = L / 2;
    var bx = x2 - (L - 1) * Math.cos(a), by = y2 - (L - 1) * Math.sin(a);
    var p = function (d, s) { return (x2 - d * Math.cos(a) - s * Math.sin(a)).toFixed(1) + "," + (y2 - d * Math.sin(a) + s * Math.cos(a)).toFixed(1); };
    return "<line x1=\"" + x1 + "\" y1=\"" + y1 + "\" x2=\"" + bx.toFixed(1) + "\" y2=\"" + by.toFixed(1) + "\" stroke=\"" + col + "\" stroke-width=\"" + w + "\"/>" +
      "<polygon points=\"" + x2 + "," + y2 + " " + p(L, W) + " " + p(L, -W) + "\" fill=\"" + col + "\"/>";
  }
  function rect(x, y, w, h, fill, extra) {
    return "<rect x=\"" + x + "\" y=\"" + y + "\" width=\"" + w + "\" height=\"" + h + "\" fill=\"" + fill + "\" " + INK + " stroke-width=\"0.7\"" + (extra || "") + "/>";
  }
  function circ(cx, cy, r, fill, extra) {
    return "<circle cx=\"" + cx + "\" cy=\"" + cy + "\" r=\"" + r + "\" fill=\"" + fill + "\" " + INK + " stroke-width=\"0.7\"" + (extra || "") + "/>";
  }
  function line(x1, y1, x2, y2, extra) {
    return "<line x1=\"" + x1 + "\" y1=\"" + y1 + "\" x2=\"" + x2 + "\" y2=\"" + y2 + "\" " + INK + " stroke-width=\"" + ((extra && extra.w) || 1) + "\"" + ((extra && extra.dash) ? " stroke-dasharray=\"" + extra.dash + "\"" : "") + "/>";
  }
  function path(d, fill, extra) {
    return "<path d=\"" + d + "\" fill=\"" + (fill || "none") + "\" " + INK + " stroke-width=\"0.8\"" + (extra || "") + "/>";
  }
  // a small table drawn in SVG: rows = [[cell, …], …] of { en, vi } or strings (numbers), widths = column widths
  function table(x, y, widths, rows, rowH) {
    rowH = rowH || 18;
    var s = "", yy = y;
    rows.forEach(function (r, ri) {
      var xx = x;
      r.forEach(function (c, ci) {
        s += rect(xx, yy, widths[ci], rowH, ri === 0 ? "#cfe6f5" : "none");
        var en = typeof c === "object" ? c.en : String(c), vi = typeof c === "object" ? c.vi : String(c);
        s += t(xx + widths[ci] / 2, yy + rowH / 2 + 3.5, en, vi, { s: 9, w: ri === 0 });
        xx += widths[ci];
      });
      yy += rowH;
    });
    return s;
  }
  // axes of a graph: origin (ox, oy), lengths, labels
  function axes(ox, oy, w, h, xen, xvi, yen, yvi) {
    return arr(ox, oy, ox + w, oy, "currentColor", 1) + arr(ox, oy, ox, oy - h, "currentColor", 1) +
      t(ox + w / 2, oy + 24, xen, xvi, { s: 9 }) +
      "<text x=\"" + (ox - 26) + "\" y=\"" + (oy - h / 2) + "\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"9\" transform=\"rotate(-90 " + (ox - 26) + " " + (oy - h / 2) + ")\" data-vi=\"" + yvi + "\">" + yen + "</text>";
  }
  var S = {};

  // ======================= 3.1 Forces and motion (pages 68–76) =======================
  function rock(cx, cy) {
    return path("M" + (cx - 34) + " " + (cy + 30) + " C" + (cx - 44) + " " + (cy + 5) + " " + (cx - 40) + " " + (cy - 30) + " " + (cx - 10) + " " + (cy - 34) +
      " C" + (cx + 20) + " " + (cy - 38) + " " + (cx + 42) + " " + (cy - 20) + " " + (cx + 38) + " " + (cy + 6) + " C" + (cx + 36) + " " + (cy + 22) + " " + (cx + 30) + " " + (cy + 30) + " " + (cx + 20) + " " + (cy + 30) + " Z", "#9aa0a6", " fill-opacity=\"0.75\"");
  }
  function ground(x, y, w) { return rect(x, y, w, 6, BROWN, " fill-opacity=\"0.6\""); }
  var figRock = svg("0 0 330 190",
    // left: rock at rest
    ground(15, 140, 140) + rock(85, 108) + "<circle cx=\"85\" cy=\"108\" r=\"2.5\" fill=\"currentColor\"/>" +
    arr(85, 108, 85, 22) + arr(85, 108, 85, 180) +
    t(90, 28, "contact force", "lực tiếp xúc", { a: "start" }) + t(90, 178, "weight", "trọng lượng", { a: "start" }) +
    lab(110, 90, 140, 78, "rock", "hòn đá") + lab(130, 143, 140, 158, "ground", "mặt đất") +
    // right: the wind is blowing
    ground(180, 140, 140) + rock(250, 108) + "<circle cx=\"250\" cy=\"108\" r=\"2.5\" fill=\"currentColor\"/>" +
    arr(250, 108, 250, 22) + arr(250, 108, 250, 180) + arr(250, 108, 198, 108) + arr(250, 108, 302, 108) +
    t(255, 28, "contact force", "lực tiếp xúc", { a: "start" }) + t(255, 178, "weight", "trọng lượng", { a: "start" }) +
    t(196, 96, "wind", "gió", { a: "start" }) + t(304, 96, "friction", "ma sát", { a: "end" }) +
    t(85, 12, "not moving", "đứng yên", { w: 1, s: 9 }) + t(250, 12, "wind blowing", "gió thổi", { w: 1, s: 9 }));

  var figPush = svg("0 0 260 150",
    ground(40, 110, 200) + rock(150, 78) + "<circle cx=\"150\" cy=\"78\" r=\"2.5\" fill=\"currentColor\"/>" +
    arr(150, 78, 150, 12) + arr(150, 78, 150, 145) + arr(150, 78, 40, 78) + arr(150, 78, 196, 78) +
    t(156, 18, "contact force", "lực tiếp xúc", { a: "start" }) + t(156, 142, "weight", "trọng lượng", { a: "start" }) +
    t(40, 62, "push from", "lực đẩy của", { a: "start" }) + t(40, 72, "large vehicle", "xe lớn", { a: "start" }) +
    t(200, 70, "friction", "ma sát", { a: "start" }) +
    arr(70, 128, 20, 128, GREEN, 1.5) + t(76, 131, "starts to move", "bắt đầu chuyển động", { a: "start", c: GREEN, s: 9 }));

  function chute(cx, top) {
    var s = path("M" + (cx - 42) + " " + (top + 40) + " C" + (cx - 46) + " " + (top - 4) + " " + (cx + 46) + " " + (top - 4) + " " + (cx + 42) + " " + (top + 40) + " Z", GOLD, " fill-opacity=\"0.7\"");
    for (var i = -3; i <= 3; i++) s += line(cx + i * 13, top + 40, cx, top + 112, { w: 0.4 });
    return s + circ(cx, top + 116, 4, "#2f9e9e") + rect(cx - 3, top + 120, 6, 14, "#2f9e9e");
  }
  var figChute = svg("0 0 340 252",
    chute(85, 70) + arr(85, 70, 85, 6) + arr(85, 204, 85, 222) +
    t(90, 20, "air resistance", "lực cản của không khí", { a: "start" }) + t(92, 215, "weight", "trọng lượng", { a: "start" }) +
    chute(255, 70) + arr(255, 70, 255, 48) + arr(255, 204, 255, 222) +
    t(260, 54, "air resistance", "lực cản của không khí", { a: "start" }) + t(262, 215, "weight", "trọng lượng", { a: "start" }) +
    t(85, 238, "parachute opens: unbalanced", "dù vừa mở: không cân bằng", { s: 9, w: 1 }) + t(85, 249, "the object slows down", "vật chậm lại", { s: 9 }) +
    t(255, 238, "later: balanced", "lúc sau: cân bằng", { s: 9, w: 1 }) + t(255, 249, "constant speed", "tốc độ không đổi", { s: 9 }));

  var figTurn = svg("0 0 372 170",
    rect(150, 10, 8, 120, BLUE, " fill-opacity=\"0.7\"") + lab(150, 30, 110, 22, "tennis racket", "vợt tennis", "end") +
    circ(132, 75, 17, "#c5e03a") + arr(115, 75, 30, 75) + t(70, 95, "hitting force on the ball", "lực đánh lên quả bóng", { s: 9 }) +
    // orbit
    circ(260, 90, 70, "none") + circ(260, 90, 9, GOLD) + t(274, 94, "Sun", "Mặt Trời", { a: "start" }) +
    circ(310, 41, 4, "#ffffff") + t(316, 38, "planet", "hành tinh", { a: "start", s: 9 }) +
    arr(310, 41, 290, 61) + t(286, 70, "Sun's gravity", "lực hấp dẫn", { a: "end", s: 8, c: RED }) +
    arr(310, 41, 290, 24, BLUE, 1.6) + t(282, 18, "direction of orbit", "hướng quỹ đạo", { a: "end", s: 8, c: BLUE }));

  var figSummary = svg("0 0 400 112",
    table(5, 5, [70, 90, 90, 140], [
      [{ en: "Size of forces", vi: "Độ lớn lực" }, { en: "Direction of forces", vi: "Hướng của lực" }, { en: "Balanced?", vi: "Cân bằng?" }, { en: "Change in movement", vi: "Thay đổi chuyển động" }],
      [{ en: "Equal", vi: "Bằng nhau" }, { en: "Opposite", vi: "Ngược nhau" }, { en: "Balanced", vi: "Cân bằng" }, { en: "None", vi: "Không đổi" }],
      [{ en: "Equal", vi: "Bằng nhau" }, { en: "Not opposite", vi: "Không ngược" }, { en: "Unbalanced", vi: "Không cân bằng" }, { en: "Change of direction", vi: "Đổi hướng" }],
      [{ en: "Not equal", vi: "Không bằng" }, { en: "Opposite", vi: "Ngược nhau" }, { en: "Unbalanced", vi: "Không cân bằng" }, { en: "Speeds up or slows down", vi: "Nhanh lên hoặc chậm lại" }],
      [{ en: "Not equal", vi: "Không bằng" }, { en: "Not opposite", vi: "Không ngược" }, { en: "Unbalanced", vi: "Không cân bằng" }, { en: "Speed and direction change", vi: "Đổi cả tốc độ lẫn hướng" }]
    ], 20));

  function meter(x, y, flip) {
    var s = rect(x, y - 7, 60, 14, "#dde3ea", " rx=\"5\"") + line(x + 8, y, x + 52, y, { w: 0.5 });
    for (var i = 0; i < 9; i++) s += line(x + 10 + i * 5, y - 3, x + 10 + i * 5, y + 1, { w: 0.5 });
    s += circ(flip ? x + 68 : x - 8, y, 6, "none");
    return s;
  }
  var figMeters = svg("0 0 400 90",
    meter(30, 45) + meter(310, 45, true) + line(90, 45, 310, 45, { w: 1 }) + rect(196, 40, 8, 18, BLUE) +
    path("M192 66 L200 58 L214 58 L206 66 Z", BLUE, " fill-opacity=\"0.8\"") +
    lab(60, 38, 60, 18, "forcemeter", "lực kế", "above") + lab(340, 38, 340, 18, "forcemeter", "lực kế", "above") +
    lab(140, 45, 140, 18, "string", "sợi dây", "above") + lab(200, 40, 236, 18, "coloured tape", "băng màu", "start") +
    lab(212, 64, 240, 76, "coloured tape fixed to desk", "băng màu dán cố định trên bàn", "start"));

  var figPlane = svg("0 0 300 120",
    path("M70 60 C80 50 220 50 240 56 L262 26 L272 26 L262 60 C200 70 90 70 70 60 Z", "#e9ecef") +
    arr(160, 60, 160, 8) + arr(160, 60, 160, 112) + arr(160, 60, 20, 60) + arr(160, 60, 292, 60) +
    t(166, 18, "lift", "lực nâng", { a: "start" }) + t(166, 110, "weight", "trọng lượng", { a: "start" }) +
    t(22, 76, "thrust", "lực đẩy", { a: "start" }) + t(290, 76, "drag", "lực cản", { a: "end" }));

  S["3.1"] = {
    defs: {
      "force": { en: "a push, a pull or a twist on an object; measured in newtons (N)", vi: "sự đẩy, kéo hoặc xoắn tác dụng lên vật; đo bằng niutơn (N)" },
      "balanced": { en: "forces are balanced when they are equal in size and opposite in direction", vi: "các lực cân bằng khi chúng bằng nhau về độ lớn và ngược nhau về hướng" },
      "opposite": { en: "pointing the other way, at 180° to each other", vi: "chỉ theo chiều ngược lại, lệch nhau 180°" },
      "direction": { en: "the way a force acts or an object moves, shown by an arrow", vi: "hướng lực tác dụng hay vật chuyển động, biểu diễn bằng mũi tên" },
      "unbalanced": { en: "forces that are not equal in size or not opposite in direction; they change how an object moves", vi: "các lực không bằng nhau hoặc không ngược hướng; chúng làm thay đổi chuyển động của vật" },
      "slow down": { en: "to move more slowly, so the speed gets smaller", vi: "chuyển động chậm hơn, tốc độ giảm" },
      "change direction": { en: "to start moving a different way", vi: "bắt đầu chuyển động theo một hướng khác" }
    },
    blocks: [
      { h: { en: "Getting started", vi: "Khởi động" } },
      { key: { en: "Even an object that is still has forces acting on it.", vi: "Ngay cả một vật đứng yên cũng có lực tác dụng lên nó." }, ideas: [0] },
      { q: [
        { en: "Which unit do we use to measure a force?", vi: "Ta đo lực bằng đơn vị nào?" },
        { en: "How do we draw forces on a diagram?", vi: "Ta vẽ lực trên sơ đồ như thế nào?" },
        { en: "Is it true that at least one force always acts on every object on Earth?", vi: "Có đúng là luôn có ít nhất một lực tác dụng lên mọi vật trên Trái Đất không?" }
      ] },

      { h: { en: "Balanced or unbalanced?", vi: "Cân bằng hay không cân bằng?" } },
      { key: { en: "Two forces are **balanced** when they are ==equal in size and opposite in direction==.", vi: "Hai lực **cân bằng (balanced)** khi chúng ==bằng nhau về độ lớn và ngược nhau về hướng==." }, ideas: [1] },
      { pts: [
        { en: "A still object is not free of forces. A **force** can push, pull or twist it even when it does not move.", vi: "Vật đứng yên không phải là không có lực. **Lực (force)** có thể đẩy, kéo hay xoắn vật ngay cả khi nó không chuyển động." },
        { en: "Gravity pulls a rock towards the centre of the Earth. This pull is the rock's weight.", vi: "Lực hấp dẫn kéo hòn đá về phía tâm Trái Đất. Lực kéo này là trọng lượng của hòn đá." },
        { en: "The ground pushes up on the rock with the contact force, so the rock does not sink.", vi: "Mặt đất đẩy hòn đá lên bằng lực tiếp xúc, nên hòn đá không lún xuống." },
        { en: "Weight and contact force are the same size and point **opposite** ways: they are balanced.", vi: "Trọng lượng và lực tiếp xúc có cùng độ lớn và chỉ theo hai hướng **ngược (opposite)** nhau: chúng cân bằng." },
        { en: "Each force has a size and a **direction**.", vi: "Mỗi lực có độ lớn và **hướng (direction)**." }
      ], ideas: [0, 1] },
      { pts: [
        { en: "More than two forces can act. When the wind pushes the rock sideways, friction with the ground pushes back.", vi: "Có thể có hơn hai lực. Khi gió đẩy hòn đá sang ngang, ma sát với mặt đất đẩy ngược lại." },
        { en: "Wind and friction are balanced, so the rock does not slide.", vi: "Gió và ma sát cân bằng nên hòn đá không trượt." }
      ], ideas: [2] },
      { fig: { svg: figRock, caption: { en: "Force diagrams of a rock: at rest, and with the wind blowing", vi: "Sơ đồ lực của hòn đá: khi nằm yên và khi có gió thổi" }, wide: true } },
      { pts: [
        { en: "A force diagram uses arrows: each arrow shows the size and the direction of one force.", vi: "Sơ đồ lực dùng mũi tên: mỗi mũi tên cho biết độ lớn và hướng của một lực." },
        { en: "==A longer arrow means a bigger force==.", vi: "==Mũi tên càng dài thì lực càng lớn==." },
        { en: "Balanced forces: draw arrows of the same length pointing opposite ways.", vi: "Lực cân bằng: vẽ các mũi tên dài bằng nhau, chỉ ngược chiều nhau." }
      ], ideas: [3] },

      { h: { en: "Starting to move", vi: "Bắt đầu chuyển động" } },
      { key: { en: "When the sideways forces are not balanced, the rock moves the way of the ==larger force==.", vi: "Khi các lực theo phương ngang không cân bằng, hòn đá chuyển động theo hướng của ==lực lớn hơn==." }, ideas: [4] },
      { pts: [
        { en: "A big vehicle pushes the rock much harder than the wind. Now the push is bigger than friction.", vi: "Một chiếc xe lớn đẩy hòn đá mạnh hơn gió rất nhiều. Lúc này lực đẩy lớn hơn ma sát." },
        { en: "The up and down forces are still balanced, so the rock does not rise or sink.", vi: "Các lực lên và xuống vẫn cân bằng, nên hòn đá không bay lên hay lún xuống." }
      ], ideas: [4] },
      { fig: { svg: figPush, caption: { en: "The sideways forces are no longer balanced", vi: "Các lực theo phương ngang không còn cân bằng" } } },

      { h: { en: "Slowing down", vi: "Chậm lại" } },
      { key: { en: "**Unbalanced** forces can make a moving object **slow down**.", vi: "Các lực **không cân bằng (unbalanced)** có thể làm vật đang chuyển động **chậm lại (slow down)**." }, ideas: [5] },
      { pts: [
        { en: "Unbalanced means unequal. A parachute is a good example.", vi: "Không cân bằng nghĩa là không bằng nhau. Chiếc dù là một ví dụ tốt." },
        { en: "Just after it opens, air resistance is bigger than the weight: the object ==slows down==.", vi: "Ngay sau khi dù mở, lực cản của không khí lớn hơn trọng lượng: vật ==chậm lại==." },
        { en: "As it slows, air resistance gets smaller until it equals the weight.", vi: "Khi vật chậm lại, lực cản của không khí giảm dần cho đến khi bằng trọng lượng." },
        { en: "Then the forces are balanced again and the object falls at a ==constant speed==.", vi: "Khi đó các lực lại cân bằng và vật rơi với ==tốc độ không đổi==." }
      ], ideas: [5, 6] },
      { fig: { svg: figChute, caption: { en: "A parachute: unbalanced forces first, balanced forces later", vi: "Chiếc dù: lúc đầu lực không cân bằng, lúc sau cân bằng" }, wide: true } },

      { h: { en: "Changing direction", vi: "Đổi hướng" } },
      { key: { en: "Unbalanced forces can also make an object **change direction**.", vi: "Lực không cân bằng cũng có thể làm vật **đổi hướng (change direction)**." }, ideas: [7] },
      { pts: [
        { en: "A tennis ball hits the racket and pushes on it.", vi: "Quả bóng tennis đập vào vợt và đẩy lên mặt vợt." },
        { en: "To send the ball back, the racket's hitting force must be bigger than the force from the ball.", vi: "Muốn đánh bóng ngược lại, lực đánh của vợt phải lớn hơn lực của quả bóng." },
        { en: "A planet orbits the Sun because the Sun's gravity is a ==constant, unbalanced force== towards the Sun.", vi: "Hành tinh quay quanh Mặt Trời vì lực hấp dẫn của Mặt Trời là một ==lực không cân bằng, không đổi== hướng về Mặt Trời." },
        { en: "Moving in a circle means the direction always changes, so a constant unbalanced force is needed.", vi: "Chuyển động tròn nghĩa là hướng luôn thay đổi, nên cần một lực không cân bằng không đổi." }
      ], ideas: [7, 8] },
      { fig: { svg: figTurn, caption: { en: "A racket turns the ball back; the Sun's gravity keeps a planet in orbit", vi: "Vợt làm bóng bay ngược lại; lực hấp dẫn của Mặt Trời giữ hành tinh trên quỹ đạo" }, wide: true } },

      { h: { en: "Summary", vi: "Tóm tắt" } },
      { key: { en: "Balanced forces: ==no change in movement==. Unbalanced forces: speed up, slow down or change direction.", vi: "Lực cân bằng: ==chuyển động không đổi==. Lực không cân bằng: nhanh lên, chậm lại hoặc đổi hướng." }, ideas: [9] },
      { fig: { svg: figSummary, caption: { en: "The size and direction of two forces, and what happens to the movement", vi: "Độ lớn và hướng của hai lực, và điều xảy ra với chuyển động" }, wide: true } },
      { q: [
        { en: "Say in your own words what balanced forces are.", vi: "Hãy nói bằng lời của em lực cân bằng là gì." },
        { en: "A box rests on the floor. Draw a labelled force diagram of it. Then draw it again while Arun pushes it sideways but it stays still.", vi: "Cái hộp nằm trên sàn. Vẽ sơ đồ lực có chú thích. Rồi vẽ lại khi Arun đẩy nó sang ngang mà nó vẫn đứng yên." },
        { en: "In a tug of war the rope stays still. Why? Give two changes that would make it move towards Team B.", vi: "Trong trò kéo co, sợi dây đứng yên. Vì sao? Nêu hai thay đổi làm dây chạy về phía đội B." }
      ] },
      { fig: { svg: figPlane, caption: { en: "The four forces on an aeroplane in the air (for the questions)", vi: "Bốn lực tác dụng lên máy bay đang bay (dùng cho câu hỏi)" } } },
      { q: [
        { en: "Use the aeroplane diagram: why does it fly at a steady speed and at a steady height? Which force must grow, or shrink, to make it go faster, higher or lower?", vi: "Dùng sơ đồ máy bay: vì sao nó bay với tốc độ và độ cao không đổi? Lực nào phải tăng hay giảm để nó bay nhanh hơn, cao hơn hay thấp hơn?" },
        { en: "A toy train runs round a circular track at a steady speed. Pick the arrows for its driving force, its friction and the force that keeps it on the circle.", vi: "Tàu đồ chơi chạy quanh đường ray tròn với tốc độ không đổi. Chọn mũi tên của lực kéo, lực ma sát và lực giữ tàu đi theo đường tròn." }
      ] },

      { h: { en: "Activity 3.1.1: Balanced or unbalanced forces?", vi: "Hoạt động 3.1.1: Lực cân bằng hay không cân bằng?" } },
      { pts: [
        { en: "Make a two-column table: balanced forces and unbalanced forces.", vi: "Kẻ bảng hai cột: lực cân bằng và lực không cân bằng." },
        { en: "Sort: a motorbike turning a corner, a skateboarder slowing down, a bowling ball rolling straight at a steady speed, a girl on a swing speeding up.", vi: "Xếp: xe máy vào cua, bạn trượt ván đang chậm lại, quả bowling lăn thẳng đều, bé gái đu xích đu nhanh dần." },
        { en: "Also: a computer on a desk, a helicopter rising straight up at a steady speed, a coconut falling faster and faster.", vi: "Thêm: máy tính trên bàn, trực thăng bay thẳng lên với tốc độ không đổi, quả dừa rơi ngày càng nhanh." },
        { en: "Then think: how did you decide? Would you use the same way again?", vi: "Sau đó nghĩ: em đã quyết định thế nào? Lần sau em có dùng lại cách đó không?" }
      ], ideas: [10] },

      { h: { en: "Think like a scientist: Measuring balanced and unbalanced forces", vi: "Tư duy như nhà khoa học: Đo lực cân bằng và không cân bằng" } },
      { key: { en: "Two forcemeters joined by a string show when two pulls are balanced and when they are not.", vi: "Hai lực kế nối bằng sợi dây cho thấy khi nào hai lực kéo cân bằng và khi nào không." }, ideas: [11] },
      { fig: { svg: figMeters, caption: { en: "Two forcemeters, a string and coloured tape", vi: "Hai lực kế, sợi dây và băng màu" }, wide: true } },
      { pts: [
        { en: "Work in pairs. A forcemeter is also called a newton meter. Keep the string tight.", vi: "Làm theo cặp. Lực kế còn gọi là newton kế. Giữ sợi dây căng." },
        { en: "Line up the tape on the string with the tape on the desk. Both pull with the same force, e.g. 4 N, then 8 N.", vi: "Căn băng màu trên dây thẳng với băng màu trên bàn. Cả hai kéo cùng một lực, ví dụ 4 N, rồi 8 N." },
        { en: "Then one person pulls 1 N less (8 N → 7 N); later make the difference 2 N or 3 N and watch the string.", vi: "Sau đó một người kéo bớt 1 N (8 N → 7 N); rồi cho hiệu hai lực là 2 N hoặc 3 N và quan sát sợi dây." }
      ], ideas: [11] },
      { q: [
        { en: "Which ways must you both pull to keep the tapes lined up? Why does the string stay still when both forces grow?", vi: "Hai người phải kéo theo hướng nào để hai băng thẳng hàng? Vì sao dây vẫn đứng yên khi cả hai lực cùng tăng?" },
        { en: "What happens when one pull is 1 N smaller? Explain with a force diagram. How does a bigger difference change the movement?", vi: "Điều gì xảy ra khi một lực nhỏ hơn 1 N? Giải thích bằng sơ đồ lực. Hiệu lớn hơn làm chuyển động thay đổi thế nào?" },
        { en: "Why can the two forcemeters be different? This is like a tug of war: what do the forcemeters stand for?", vi: "Vì sao hai lực kế không cần giống nhau? Thí nghiệm giống trò kéo co: hai lực kế tượng trưng cho gì?" }
      ] }
    ],
    extend: [
      { src: 0, icon: "🚌", tag: { en: "Your body", vi: "Cơ thể em" },
        q: { en: "Why do you lurch forwards when a bus brakes hard?", vi: "Vì sao em bị chúi về phía trước khi xe buýt phanh gấp?" },
        a: { en: "Newton's first law: with balanced forces, a still object stays still and a moving one keeps moving in a straight line. Your body ==keeps moving== while the bus slows – that is why seat belts matter.",
             vi: "Định luật I Newton: khi lực cân bằng, vật đứng yên vẫn đứng yên, vật chuyển động vẫn chuyển động thẳng đều. Người em vẫn tiếp tục chuyển động khi xe chậm lại – vì thế cần thắt dây an toàn." } },
      { src: 1, icon: "📏", tag: { en: "Vietnam", vi: "Việt Nam" },
        q: { en: "How do Vietnamese textbooks draw a force?", vi: "Sách giáo khoa Việt Nam vẽ lực thế nào?" },
        a: { en: "As an arrow with a starting point, a line of action, a direction and a length drawn to a ==chosen scale==, e.g. 1 cm for 10 N.",
             vi: "Bằng mũi tên có điểm đặt, phương, chiều và độ dài theo một tỉ xích chọn trước, ví dụ 1 cm ứng với 10 N." } },
      { src: 2, icon: "🪂", tag: { en: "Record", vi: "Kỉ lục" },
        q: { en: "How fast does a skydiver fall?", vi: "Người nhảy dù rơi nhanh cỡ nào?" },
        a: { en: "In free fall the steady speed is about 50 m/s. With the parachute open the new steady speed is only about ==5 m/s==, slow enough to land safely.",
             vi: "Khi rơi tự do, tốc độ ổn định khoảng 50 m/s. Khi dù mở, tốc độ ổn định mới chỉ khoảng 5 m/s, đủ chậm để tiếp đất an toàn." } }
    ]
  };

  // ======================= 3.2 Speed (pages 77–83) =======================
  function tri(cx, by, w, cover) {
    var h = w * 0.8, s = path("M" + cx + " " + (by - h) + " L" + (cx + w / 2) + " " + by + " L" + (cx - w / 2) + " " + by + " Z", "#a5d8ff") +
      line(cx - w * 0.3, by - h * 0.42, cx + w * 0.3, by - h * 0.42, { w: 0.8 }) + line(cx, by - h * 0.42, cx, by, { w: 0.8 });
    var parts = [["distance", "quãng đường", cx, by - h * 0.55], ["speed", "tốc độ", cx - w * 0.2, by - h * 0.15], ["time", "thời gian", cx + w * 0.2, by - h * 0.15]];
    parts.forEach(function (p) {
      if (p[0] === cover) s += rect(p[2] - 22, p[3] - 9, 44, 13, "#c08552", " rx=\"5\" fill-opacity=\"0.85\"");
      else s += t(p[2], p[3], p[0], p[1], { s: 8.5 });
    });
    return s;
  }
  var figTriangle = svg("0 0 440 128",
    tri(55, 80, 84) + tri(165, 80, 84, "speed") + tri(275, 80, 84, "time") + tri(385, 80, 84, "distance") +
    t(55, 100, "formula triangle", "tam giác công thức", { s: 9, w: 1 }) +
    t(165, 100, "speed = distance / time", "tốc độ = quãng đường / thời gian", { s: 8.5 }) +
    t(275, 100, "time = distance / speed", "thời gian = quãng đường / tốc độ", { s: 9 }) +
    t(385, 100, "distance = speed × time", "quãng đường = tốc độ × thời gian", { s: 9 }) +
    t(220, 122, "cover the quantity you want; what is left is the calculation", "che đại lượng cần tìm; phần còn lại là phép tính", { s: 8.5, c: GREY }));

  var figBus = svg("0 0 360 92",
    rect(20, 20, 54, 26, GOLD, " rx=\"4\" fill-opacity=\"0.8\"") + circ(32, 48, 5, "#555") + circ(62, 48, 5, "#555") + t(47, 37, "bus", "xe buýt", { s: 9 }) +
    line(20, 62, 320, 62, { w: 1 }) + line(20, 57, 20, 67) + line(320, 57, 320, 67) +
    t(170, 78, "distance 100 m, time 20 s", "quãng đường 100 m, thời gian 20 s", { s: 9 }) +
    arr(90, 33, 300, 33, BLUE, 1.5) +
    t(195, 26, "in each 1 s it travels 100 m / 20 = 5 m", "mỗi 1 s xe đi được 100 m / 20 = 5 m", { s: 9, c: BLUE }));

  var figRamp = svg("-30 0 430 128",
    rect(10, 92, 380, 8, BROWN, " fill-opacity=\"0.6\"") +
    rect(30, 74, 40, 18, "#dee2e6") + rect(34, 58, 34, 16, "#dee2e6") + rect(32, 44, 38, 14, "#dee2e6") +
    line(70, 44, 150, 92, { w: 3 }) + circ(74, 38, 5, "#c5e03a") +
    line(22, 44, 22, 92, { dash: "3 2" }) + t(18, 72, "height", "độ cao", { a: "end", s: 9 }) +
    lab(74, 38, 100, 18, "ball", "quả bóng", "start") + lab(110, 68, 140, 52, "ramp", "tấm dốc", "start") +
    rect(150, 88, 6, 4, BLUE) + rect(345, 88, 6, 4, BLUE) + line(156, 92, 345, 92, { w: 2 }) +
    lab(153, 88, 175, 64, "coloured tape", "băng màu", "start") + lab(348, 88, 340, 64, "coloured tape", "băng màu", "end") +
    lab(250, 92, 250, 112, "metre rule (1 m)", "thước mét (1 m)", "below"));

  var figTravel = svg("0 0 230 175",
    table(10, 5, [120, 90], [
      [{ en: "Method of travel", vi: "Cách đi" }, { en: "Typical speed in m/s", vi: "Tốc độ điển hình (m/s)" }],
      [{ en: "walking", vi: "đi bộ" }, "2"], [{ en: "cycling", vi: "đạp xe" }, "7"], [{ en: "horse riding", vi: "cưỡi ngựa" }, "10"],
      [{ en: "bus", vi: "xe buýt" }, "12"], [{ en: "small motorcycle", vi: "xe máy nhỏ" }, "20"], [{ en: "car", vi: "ô tô" }, "30"],
      [{ en: "train", vi: "tàu hỏa" }, "35"], [{ en: "aeroplane", vi: "máy bay" }, "200"]
    ], 18));

  S["3.2"] = {
    defs: {
      "speed": { en: "how far an object travels in each unit of time", vi: "quãng đường vật đi được trong mỗi đơn vị thời gian" },
      "metres per second": { en: "the standard unit of speed: the number of metres travelled in each second", vi: "đơn vị chuẩn của tốc độ: số mét đi được trong mỗi giây" },
      "m/s": { en: "short way to write metres per second", vi: "cách viết tắt của mét trên giây" },
      "per": { en: "'in each', e.g. metres per second = metres in each second", vi: "«trong mỗi», ví dụ mét trên giây = số mét trong mỗi giây" },
      "metre": { en: "the standard unit of length or distance (m)", vi: "đơn vị chuẩn của độ dài hay quãng đường (m)" },
      "second": { en: "the standard unit of time (s)", vi: "đơn vị chuẩn của thời gian (s)" },
      "calculate": { en: "to work out a value using numbers and an equation", vi: "tìm ra một giá trị bằng các con số và một phương trình" },
      "constant": { en: "not changing", vi: "không thay đổi" },
      "average speed": { en: "total distance divided by total time, for a journey where the speed changes", vi: "tổng quãng đường chia cho tổng thời gian, cho hành trình có tốc độ thay đổi" }
    },
    blocks: [
      { h: { en: "Getting started", vi: "Khởi động" } },
      { q: [
        { en: "What are the speed limits for cars where you live?", vi: "Giới hạn tốc độ cho ô tô ở nơi em sống là bao nhiêu?" },
        { en: "Speed limit signs often show no unit. Which unit is used for car speeds?", vi: "Biển giới hạn tốc độ thường không ghi đơn vị. Tốc độ ô tô dùng đơn vị nào?" }
      ] },

      { h: { en: "Units of speed", vi: "Đơn vị của tốc độ" } },
      { key: { en: "Scientists everywhere use one standard unit of **speed**: **metres per second**, written **m/s**.", vi: "Nhà khoa học ở mọi nơi dùng một đơn vị chuẩn của **tốc độ (speed)**: **mét trên giây (metres per second)**, viết **m/s**." }, ideas: [0, 1] },
      { pts: [
        { en: "Many units are used: ships often use knots, aeroplanes use Mach, roads use kilometres per hour or miles per hour.", vi: "Có nhiều đơn vị: tàu thủy thường dùng hải lí/giờ, máy bay dùng số Mach, đường bộ dùng km/h hoặc dặm/giờ." },
        { en: "Different units cause confusion, so scientists use standard units in every country.", vi: "Nhiều đơn vị dễ gây nhầm lẫn, nên nhà khoa học dùng đơn vị chuẩn ở mọi quốc gia." },
        { en: "**Per** means ==in each==. So m/s is the number of metres travelled in each second.", vi: "**Trên (per)** nghĩa là ==trong mỗi==. Vậy m/s là số mét đi được trong mỗi giây." },
        { en: "The **metre** is the unit of distance and the **second** is the unit of time.", vi: "**Mét (metre)** là đơn vị quãng đường, **giây (second)** là đơn vị thời gian." },
        { en: "A horse running at 15 m/s covers 15 m in every second.", vi: "Con ngựa chạy 15 m/s đi được 15 m trong mỗi giây." }
      ], ideas: [0, 1, 2] },

      { h: { en: "Calculating speed", vi: "Tính tốc độ" } },
      { key: { en: "==speed = distance ÷ time==", vi: "==tốc độ = quãng đường : thời gian==" }, ideas: [3] },
      { pts: [
        { en: "To **calculate** speed in m/s, find how many metres are travelled in each second.", vi: "Muốn **tính (calculate)** tốc độ theo m/s, hãy tìm số mét đi được trong mỗi giây." },
        { en: "Metres in each second = total distance travelled ÷ total time, and that is the speed.", vi: "Số mét trong mỗi giây = tổng quãng đường : tổng thời gian, và đó chính là tốc độ." },
        { en: "Example: a bus goes 100 m in 20 s, so speed = 100 ÷ 20 = 5 m/s.", vi: "Ví dụ: xe buýt đi 100 m hết 20 s, nên tốc độ = 100 : 20 = 5 m/s." }
      ], ideas: [3] },
      { fig: { svg: figBus, caption: { en: "100 m in 20 s: how many metres in each second?", vi: "100 m trong 20 s: mỗi giây đi được bao nhiêu mét?" }, wide: true } },
      { pts: [
        { en: "On a journey the speed is rarely **constant** (constant = not changing).", vi: "Trên một hành trình, tốc độ hiếm khi **không đổi (constant)** (không đổi = không thay đổi)." },
        { en: "So we often say **average speed**. It is worked out in exactly the same way.", vi: "Vì thế ta thường nói **tốc độ trung bình (average speed)**. Cách tính giống hệt." }
      ], ideas: [4] },

      { h: { en: "The formula triangle", vi: "Tam giác công thức" } },
      { key: { en: "Cover the quantity you need in the triangle: the other two show how to work it out.", vi: "Che đại lượng cần tìm trong tam giác: hai đại lượng còn lại cho biết cách tính." }, ideas: [5] },
      { fig: { svg: figTriangle, caption: { en: "A formula triangle for speed, distance and time", vi: "Tam giác công thức của tốc độ, quãng đường và thời gian" }, wide: true } },
      { pts: [
        { en: "distance = speed × time: Marcus cycles at 4 m/s for 60 s, so he goes 4 × 60 = 240 m.", vi: "quãng đường = tốc độ × thời gian: Marcus đạp xe 4 m/s trong 60 s, đi được 4 × 60 = 240 m." },
        { en: "time = distance ÷ speed: a car at 35 m/s covers 2100 m in 2100 ÷ 35 = 60 s.", vi: "thời gian = quãng đường : tốc độ: ô tô 35 m/s đi 2100 m hết 2100 : 35 = 60 s." }
      ], ideas: [5] },

      { h: { en: "Other units", vi: "Đơn vị khác" } },
      { pts: [
        { en: "Distance in km ÷ time in hours gives a speed in km/h: 2500 km in 5 hours = 500 km/h.", vi: "Quãng đường (km) : thời gian (giờ) cho tốc độ theo km/h: 2500 km trong 5 giờ = 500 km/h." },
        { en: "Unless told otherwise, work in metres, seconds and metres per second.", vi: "Nếu đề không nói khác, hãy dùng mét, giây và mét trên giây." },
        { en: "Always ==show your working steps== and ==give the unit== with your answer.", vi: "Luôn ==trình bày các bước làm== và ==ghi đơn vị== cùng đáp số." }
      ], ideas: [6] },

      { h: { en: "The highest possible speed", vi: "Tốc độ lớn nhất có thể" } },
      { pts: [
        { en: "Since the 1930s the speed of light, about 1 000 000 000 km/h, is thought to be the highest possible speed.", vi: "Từ những năm 1930, tốc độ ánh sáng, khoảng 1 000 000 000 km/h, được coi là tốc độ lớn nhất có thể." },
        { en: "Albert Einstein predicted it by calculation; other scientists confirmed it by experiment. Nothing faster has been seen.", vi: "Albert Einstein dự đoán bằng tính toán; các nhà khoa học khác xác nhận bằng thí nghiệm. Chưa thấy gì nhanh hơn." },
        { en: "Science moves forward by collaboration (working in groups) and peer review (checking each other's work).", vi: "Khoa học tiến bộ nhờ hợp tác (làm việc nhóm) và bình duyệt (kiểm tra công việc của nhau)." }
      ], ideas: [7] },
      { q: [
        { en: "Write equations for speed, for distance travelled and for time taken. What is the standard unit of speed?", vi: "Viết phương trình tính tốc độ, quãng đường và thời gian. Đơn vị chuẩn của tốc độ là gì?" },
        { en: "A sprinter runs 100 m in 10 s. Work out the average speed and say why it is an average.", vi: "Một vận động viên chạy 100 m hết 10 s. Tính tốc độ trung bình và giải thích vì sao đó là trung bình." },
        { en: "A car goes 210 m in 6 s. Find its speed, the distance in 14 s and the time for 1925 m.", vi: "Ô tô đi 210 m hết 6 s. Tìm tốc độ, quãng đường trong 14 s và thời gian đi 1925 m." },
        { en: "Aeroplanes: 8100 km in 9 hours; 800 km/h for 6 hours; 950 km/h over 7125 km. A worm moves 3 m in 2 hours. Work out what is asked, with units.", vi: "Máy bay: 8100 km trong 9 giờ; 800 km/h trong 6 giờ; 950 km/h trên 7125 km. Con giun đi 3 m trong 2 giờ. Tính các đại lượng được hỏi, có đơn vị." }
      ] },

      { h: { en: "Activity 3.2.1: Speed, distance and time", vi: "Hoạt động 3.2.1: Tốc độ, quãng đường và thời gian" } },
      { pts: [
        { en: "Find distances near your home with a map or the internet: short ones (home to school) and long ones (between cities).", vi: "Tìm khoảng cách quanh nhà bằng bản đồ hoặc internet: quãng ngắn (nhà đến trường) và quãng dài (giữa các thành phố)." },
        { en: "Use the table of typical speeds to work out the time for each distance with sensible ways of travelling.", vi: "Dùng bảng tốc độ điển hình để tính thời gian cho từng quãng đường với những cách đi phù hợp." }
      ], ideas: [8] },
      { fig: { svg: figTravel, caption: { en: "Typical speeds of different methods of travel", vi: "Tốc độ điển hình của các cách đi lại" } } },

      { h: { en: "Think like a scientist: Calculating speed", vi: "Tư duy như nhà khoa học: Tính tốc độ" } },
      { key: { en: "Time a tennis ball over 1 m after it rolls down a ramp, for several release heights.", vi: "Bấm giờ quả bóng tennis đi hết 1 m sau khi lăn xuống dốc, với nhiều độ cao thả khác nhau." }, ideas: [9] },
      { fig: { svg: figRamp, caption: { en: "The ramp, the ball and the two pieces of tape 1 m apart", vi: "Tấm dốc, quả bóng và hai mẩu băng màu cách nhau 1 m" }, wide: true } },
      { pts: [
        { en: "Groups of 3–4. Fix the bottom of the ramp with tape; put tape 1 m further on, and tape near the top where you release the ball.", vi: "Nhóm 3–4 bạn. Dán cố định chân dốc; dán băng cách đó 1 m, và dán băng gần đỉnh dốc ở chỗ thả bóng." },
        { en: "Measure the release height. Time the ball between the two tapes on the desk.", vi: "Đo độ cao chỗ thả. Bấm giờ quả bóng đi giữa hai mẩu băng trên bàn." },
        { en: "Repeat twice more, find the mean time, then try other heights.", vi: "Lặp lại hai lần nữa, tính thời gian trung bình, rồi thử các độ cao khác." }
      ], ideas: [9] },
      { pts: [
        { en: "Record the results in a table and add a speed column with its unit in the heading.", vi: "Ghi kết quả vào bảng, thêm cột tốc độ có đơn vị ở tiêu đề." },
        { en: "Plot a line graph: height on the horizontal axis, speed on the vertical axis, units on both.", vi: "Vẽ đồ thị đường: độ cao ở trục ngang, tốc độ ở trục đứng, có đơn vị ở cả hai trục." }
      ], ideas: [10] },
      { q: [
        { en: "Name the independent and the dependent variable, and two variables you kept the same.", vi: "Nêu biến độc lập, biến phụ thuộc và hai biến được giữ không đổi." },
        { en: "Give two reasons for repeating each measurement. Describe the trend in your results.", vi: "Nêu hai lí do phải đo lặp lại. Mô tả xu hướng của kết quả." }
      ] }
    ],
    extend: [
      { src: 0, icon: "🔁", tag: { en: "Maths", vi: "Toán" },
        q: { en: "How do you change m/s into km/h quickly?", vi: "Đổi m/s sang km/h nhanh thế nào?" },
        a: { en: "Multiply by 3.6, because ==1 m/s = 3.6 km/h==. So 10 m/s = 36 km/h and 25 m/s = 90 km/h.", vi: "Nhân với 3.6, vì 1 m/s = 3.6 km/h. Vậy 10 m/s = 36 km/h và 25 m/s = 90 km/h." } },
      { src: 1, icon: "🚦", tag: { en: "Vietnam", vi: "Việt Nam" },
        q: { en: "What unit do Vietnamese speed signs use?", vi: "Biển báo tốc độ ở Việt Nam dùng đơn vị gì?" },
        a: { en: "km/h, though the unit is not printed. In busy town areas cars are usually limited to ==50–60 km/h==.", vi: "km/h, dù không in đơn vị. Trong khu đông dân cư, ô tô thường chỉ được chạy tối đa 50–60 km/h." } },
      { src: 2, icon: "⚓", tag: { en: "Units", vi: "Đơn vị" },
        q: { en: "What are a knot and Mach 1?", vi: "Hải lí/giờ và Mach 1 là gì?" },
        a: { en: "1 knot ≈ 1.85 km/h. Mach 1 is the speed of sound, about 340 m/s in air. Light covers about 300 000 km each second, so sunlight reaches us in ==about 8 minutes==.", vi: "1 hải lí/giờ ≈ 1.85 km/h. Mach 1 là tốc độ âm thanh, khoảng 340 m/s trong không khí. Ánh sáng đi khoảng 300 000 km mỗi giây, nên ánh sáng Mặt Trời tới ta mất khoảng 8 phút." } }
    ]
  };

  // ======================= 3.3 Describing movement (pages 84–90) =======================
  var figCarGraph = svg("0 0 330 190",
    rect(50, 20, 80, 140, "#a5d8ff", " fill-opacity=\"0.5\" stroke=\"none\"") + rect(130, 20, 70, 140, "#ffec99", " fill-opacity=\"0.6\" stroke=\"none\"") +
    rect(200, 20, 35, 140, "#b2f2bb", " fill-opacity=\"0.7\" stroke=\"none\"") + rect(235, 20, 55, 140, "#fcc2d7", " fill-opacity=\"0.6\" stroke=\"none\"") +
    axes(50, 160, 260, 150, "Time", "Thời gian", "Distance from A", "Khoảng cách tới A") +
    "<polyline points=\"50,160 130,110 200,110 235,32 290,160\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/>" +
    t(90, 14, "1", "1", { w: 1 }) + t(165, 14, "2", "2", { w: 1 }) + t(217, 14, "3", "3", { w: 1 }) + t(262, 14, "4", "4", { w: 1 }) +
    t(46, 158, "A", "A", { a: "end", w: 1 }) + t(126, 105, "B", "B", { a: "end", w: 1 }) + t(231, 30, "C", "C", { a: "end", w: 1 }) + t(294, 154, "A", "A", { a: "start", w: 1 }));

  function grid(ox, oy, w, h, nx, ny) {
    var s = "";
    for (var i = 0; i <= nx; i++) s += line(ox + i * w / nx, oy, ox + i * w / nx, oy - h, { w: i % 5 ? 0.2 : 0.5 });
    for (var j = 0; j <= ny; j++) s += line(ox, oy - j * h / ny, ox + w, oy - j * h / ny, { w: j % 5 ? 0.2 : 0.5 });
    return "<g opacity=\"0.5\">" + s + "</g>";
  }
  // train: x 0–500 s over 250 px (0.5 px/s), y 0–2500 m over 150 px (0.06 px/m)
  var figTrain = svg("0 0 330 210",
    grid(50, 170, 250, 150, 25, 25) + line(50, 170, 300, 170) + line(50, 170, 50, 20) +
    [0, 100, 200, 300, 400, 500].map(function (v) { return t(50 + v * 0.5, 182, String(v), String(v), { s: 8 }); }).join("") +
    [0, 500, 1000, 1500, 2000, 2500].map(function (v) { return t(46, 173 - v * 0.06, String(v), String(v), { s: 8, a: "end" }); }).join("") +
    t(175, 200, "Time in s", "Thời gian (s)", { s: 9 }) +
    "<text x=\"14\" y=\"95\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"9\" transform=\"rotate(-90 14 95)\" data-vi=\"Khoảng cách tới P (m)\">Distance from P in m</text>" +
    "<polyline points=\"50,170 150,50 220,50 270,170\" fill=\"none\" stroke=\"" + RED + "\" stroke-width=\"1.8\"/>" +
    lab(55, 165, 80, 150, "leaving P", "rời ga P") + lab(150, 50, 140, 34, "arriving at R", "đến ga R", "end") +
    lab(220, 50, 232, 34, "leaving R", "rời ga R") + lab(270, 170, 282, 140, "arriving at P", "về ga P"));

  // boat: x 0–150 s over 255 px (1.7 px/s), y 0–100 m over 150 px (1.5 px/m)
  var figBoat = svg("0 0 330 210",
    grid(50, 170, 255, 150, 30, 20) + line(50, 170, 305, 170) + line(50, 170, 50, 20) +
    [0, 30, 60, 90, 120, 150].map(function (v) { return t(50 + v * 1.7, 182, String(v), String(v), { s: 8 }); }).join("") +
    [0, 20, 40, 60, 80, 100].map(function (v) { return t(46, 173 - v * 1.5, String(v), String(v), { s: 8, a: "end" }); }).join("") +
    t(177, 200, "Time in s", "Thời gian (s)", { s: 9 }) +
    "<text x=\"14\" y=\"95\" text-anchor=\"middle\" fill=\"currentColor\" font-size=\"9\" transform=\"rotate(-90 14 95)\" data-vi=\"Khoảng cách từ điểm xuất phát (m)\">Distance from start in m</text>" +
    "<polyline points=\"50,170 118,50 220,50 274,170\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"/>");

  S["3.3"] = {
    defs: {
      "distance/time graph": { en: "a graph with distance on the vertical axis and time on the horizontal axis; it shows how an object moves", vi: "đồ thị có quãng đường ở trục đứng và thời gian ở trục ngang; cho thấy vật chuyển động thế nào" },
      "stationary": { en: "not moving; the speed is zero", vi: "không chuyển động; tốc độ bằng 0" },
      "at rest": { en: "another way to say stationary: not moving", vi: "một cách nói khác của đứng yên: không chuyển động" },
      "sketch": { en: "a quick graph that shows the shape of a journey, without numbers on the axes", vi: "đồ thị vẽ nhanh cho thấy dạng của hành trình, không cần số trên các trục" },
      "safety precautions": { en: "things you do to keep people safe during an experiment", vi: "những việc làm để giữ an toàn cho mọi người trong thí nghiệm" }
    },
    blocks: [
      { h: { en: "Getting started", vi: "Khởi động" } },
      { q: [
        { en: "You stand on a path, then run at a constant speed. Plot distance run (up) against time (across): what shape is the line?", vi: "Em đứng trên đường rồi chạy với tốc độ không đổi. Vẽ quãng đường (trục đứng) theo thời gian (trục ngang): đường có dạng gì?" }
      ] },

      { h: { en: "Distance/time graphs", vi: "Đồ thị quãng đường – thời gian" } },
      { key: { en: "Distance up the side, time along the bottom: a **distance/time graph** describes a movement.", vi: "Quãng đường ở trục đứng, thời gian ở trục ngang: **đồ thị quãng đường – thời gian (distance/time graph)** mô tả chuyển động." }, ideas: [0] },
      { pts: [
        { en: "Scientists use graphs to show how two variables are linked, and also to describe how an object moves.", vi: "Nhà khoa học dùng đồ thị để thể hiện hai biến liên hệ thế nào, và cũng để mô tả vật chuyển động ra sao." },
        { en: "A graph beats words: ==trends and patterns are easy to see==.", vi: "Đồ thị tốt hơn lời văn: ==dễ thấy xu hướng và quy luật==." },
        { en: "You can read off any distance or time on the journey, work out values such as speed, and see the whole trip at once.", vi: "Em đọc được mọi quãng đường hay thời gian của hành trình, tính được các giá trị như tốc độ, và thấy cả chuyến đi một lúc." }
      ], ideas: [0, 1] },
      { fig: { svg: figCarGraph, caption: { en: "A car goes from A to C and back to A, in four parts", vi: "Ô tô đi từ A đến C rồi quay về A, chia bốn đoạn" }, wide: true } },
      { pts: [
        { en: "Part 1: from A at a constant speed, the same distance each second. The line is ==straight and slopes upwards==.", vi: "Đoạn 1: từ A với tốc độ không đổi, mỗi giây đi được quãng đường như nhau. Đường ==thẳng và dốc lên==." },
        { en: "Part 2: the car stops at B. It is **stationary** (also called **at rest**): speed zero.", vi: "Đoạn 2: xe dừng ở B. Xe **đứng yên (stationary)** (còn gọi là **at rest**): tốc độ bằng 0." },
        { en: "The distance from A stays the same while time goes on, so the line is ==horizontal==.", vi: "Khoảng cách tới A không đổi trong khi thời gian vẫn trôi, nên đường ==nằm ngang==." },
        { en: "Part 3: on to C, faster than from A to B. More metres each second: a ==steeper== upward line.", vi: "Đoạn 3: đi tiếp tới C, nhanh hơn đoạn A–B. Mỗi giây đi được nhiều mét hơn: đường dốc lên ==dốc hơn==." },
        { en: "Part 4: back from C to A at a constant speed. The distance from the start falls: a straight ==downward== line.", vi: "Đoạn 4: từ C về A với tốc độ không đổi. Khoảng cách tới điểm xuất phát giảm: đường thẳng ==dốc xuống==." }
      ], ideas: [2, 3, 4, 5] },
      { pts: [
        { en: "This car graph is a **sketch**: a sketch graph needs no numbers on the axes.", vi: "Đồ thị ô tô này là một đồ thị **phác họa (sketch)**: đồ thị phác họa không cần số trên các trục." }
      ], ideas: [6] },

      { h: { en: "Using numbers on a graph", vi: "Dùng số trên đồ thị" } },
      { key: { en: "Read the distance up the side and the time along the bottom, then ==speed = distance ÷ time==.", vi: "Đọc quãng đường ở trục đứng, thời gian ở trục ngang, rồi ==tốc độ = quãng đường : thời gian==." }, ideas: [7] },
      { pts: [
        { en: "Stations P and R are 2000 m apart. The train leaves P at time 0 and takes 200 s to reach R.", vi: "Ga P và R cách nhau 2000 m. Tàu rời P lúc 0 s và đến R sau 200 s." },
        { en: "It waits at R for 140 s, then returns to P in 100 s.", vi: "Tàu đỗ ở R 140 s, rồi quay về P hết 100 s." },
        { en: "Way out: 2000 m ÷ 200 s = 10 m/s. Way back: the time is 440 − 340 = 100 s, so 2000 ÷ 100 = 20 m/s.", vi: "Lượt đi: 2000 m : 200 s = 10 m/s. Lượt về: thời gian 440 − 340 = 100 s, nên 2000 : 100 = 20 m/s." }
      ], ideas: [7] },
      { fig: { svg: figTrain, caption: { en: "A short train journey between stations P and R", vi: "Chuyến tàu ngắn giữa hai ga P và R" }, wide: true } },
      { q: [
        { en: "Sketch a distance/time graph for an object moving steadily away from a start. Add a line labelled 'faster' and one labelled 'slower'.", vi: "Phác họa đồ thị cho vật đi đều ra xa điểm xuất phát. Thêm một đường ghi 'faster' và một đường ghi 'slower'." },
        { en: "Marcus cycles at a steady speed, stops to talk to a friend, then cycles on more slowly to the shop. Sketch and label his graph.", vi: "Marcus đạp xe đều, dừng lại nói chuyện với bạn, rồi đạp tiếp chậm hơn đến cửa hàng. Phác họa và ghi chú đồ thị." },
        { en: "Use the boat graph below: how far is one crossing, how fast is each crossing, how long did it stop, and how long was the whole trip?", vi: "Dùng đồ thị chiếc thuyền dưới đây: mỗi lần qua hồ dài bao nhiêu, tốc độ mỗi lần, thuyền dừng bao lâu, cả chuyến mất bao lâu?" }
      ] },
      { fig: { svg: figBoat, caption: { en: "A boat crosses a lake and comes back (for the question)", vi: "Chiếc thuyền qua hồ rồi quay lại (dùng cho câu hỏi)" }, wide: true } },

      { h: { en: "Activity 3.3.1: My journey", vi: "Hoạt động 3.3.1: Chuyến đi của em" } },
      { pts: [
        { en: "Think of a recent trip – walking or by another way, to school or further.", vi: "Nghĩ về một chuyến đi gần đây – đi bộ hay cách khác, đến trường hay xa hơn." },
        { en: "Sketch its distance/time graph and label what each part shows.", vi: "Phác họa đồ thị quãng đường – thời gian và ghi chú ý nghĩa từng đoạn." },
        { en: "Swap graphs with a partner: can each of you understand the other's journey from the graph?", vi: "Đổi đồ thị với bạn: mỗi người có hiểu chuyến đi của người kia qua đồ thị không?" }
      ], ideas: [8] },

      { h: { en: "Think like a scientist: Walking and running", vi: "Tư duy như nhà khoa học: Đi bộ và chạy" } },
      { key: { en: "Plan, measure and compare average walking and running speeds in m/s.", vi: "Lập kế hoạch, đo và so sánh tốc độ trung bình khi đi bộ và khi chạy, theo m/s." }, ideas: [9] },
      { pts: [
        { en: "Groups of 3–4, with a safe running space, a tape measure, a stopwatch and graph paper.", vi: "Nhóm 3–4 bạn, có chỗ chạy an toàn, thước dây, đồng hồ bấm giây và giấy kẻ ô." },
        { en: "Plan what to measure and how. List the **safety precautions** for the runner, then measure safely and record the results.", vi: "Lập kế hoạch đo gì và đo thế nào. Liệt kê **biện pháp an toàn (safety precautions)** cho người chạy, rồi đo an toàn và ghi kết quả." }
      ], ideas: [9] },
      { pts: [
        { en: "Work out the average walking and running speeds in m/s.", vi: "Tính tốc độ trung bình khi đi bộ và khi chạy, theo m/s." },
        { en: "Draw both on one distance/time graph and label each line.", vi: "Vẽ cả hai trên cùng một đồ thị quãng đường – thời gian và ghi tên từng đường." }
      ], ideas: [10] },
      { q: [
        { en: "Explain how the two lines differ, using both distance and time.", vi: "Giải thích hai đường khác nhau thế nào, nói đến cả quãng đường và thời gian." },
        { en: "Which is better for a journey: a distance/time graph or a description in words? Why?", vi: "Với một chuyến đi, cái nào tốt hơn: đồ thị quãng đường – thời gian hay mô tả bằng lời? Vì sao?" }
      ] }
    ],
    extend: [
      { src: 0, icon: "📈", tag: { en: "Maths", vi: "Toán" },
        q: { en: "What does the slope of a distance/time line tell you?", vi: "Độ dốc của đường trên đồ thị cho biết gì?" },
        a: { en: "The slope is the speed: the extra distance divided by the time it took. A ==curved line== means the speed is changing.", vi: "Độ dốc chính là tốc độ: quãng đường tăng thêm chia cho thời gian tương ứng. Đường cong nghĩa là tốc độ đang thay đổi." } },
      { src: 1, icon: "📱", tag: { en: "Everyday", vi: "Đời sống" },
        q: { en: "How does a map app know your average speed?", vi: "Ứng dụng bản đồ biết tốc độ trung bình của em bằng cách nào?" },
        a: { en: "It records the distance and the time of your trip and divides one by the other – ==the same as reading a graph==.", vi: "Nó ghi quãng đường và thời gian chuyến đi rồi chia cho nhau – giống hệt cách đọc đồ thị." } },
      { src: 2, icon: "🇻🇳", tag: { en: "Vietnam", vi: "Việt Nam" },
        q: { en: "What do Vietnamese textbooks call this graph?", vi: "Sách Việt Nam gọi đồ thị này là gì?" },
        a: { en: "Đồ thị quãng đường – thời gian, with time t on the horizontal axis and distance s on the vertical axis.", vi: "Đồ thị quãng đường – thời gian, với thời gian t ở trục ngang và quãng đường s ở trục đứng." } }
    ]
  };

  // ======================= 3.4 Turning forces (pages 91–98) =======================
  var figLevers = svg("0 0 400 150",
    // bicycle crank
    circ(80, 80, 38, "none", " stroke-dasharray=\"3 2\"") + circ(80, 80, 6, GREY) +
    "<line x1=\"80\" y1=\"80\" x2=\"122\" y2=\"40\" stroke=\"" + GREY + "\" stroke-width=\"8\" stroke-linecap=\"round\"/>" +
    rect(114, 30, 22, 9, "#495057") + arr(125, 14, 125, 29, RED, 2) + t(130, 16, "push", "đạp", { a: "start", s: 9, c: RED }) +
    lab(104, 58, 150, 66, "lever (crank)", "đòn bẩy (tay quay)") + lab(80, 86, 120, 110, "pivot", "điểm tựa") +
    t(80, 140, "bicycle pedal", "bàn đạp xe đạp", { s: 9, w: 1 }) +
    // bent arm
    path("M232 20 C222 22 220 60 226 90 L232 104 L292 104 C300 104 302 92 294 90 L244 88 C246 60 246 26 238 20 Z", "#f4c7a1") +
    circ(236, 96, 4, "currentColor") + lab(236, 96, 215, 118, "pivot (elbow)", "điểm tựa (khuỷu tay)", "end") +
    lab(270, 96, 300, 70, "lever (forearm)", "đòn bẩy (cẳng tay)") + arr(280, 104, 280, 84, BLUE, 1.5) +
    t(260, 140, "bending your arm", "gập tay", { s: 9, w: 1 }));

  var figArm = svg("0 0 300 140",
    path("M40 10 C25 12 25 70 32 96 L40 108 L230 108 C244 108 246 88 232 86 L58 84 C60 50 60 14 52 10 Z", "#a5d8ff") +
    circ(238, 92, 12, "#868e96") + circ(44, 98, 3.5, "currentColor") +
    arr(238, 104, 238, 132) + t(246, 130, "20 N", "20 N", { a: "start", w: 1, c: RED }) +
    arr(140, 70, 46, 70, "currentColor", 1) + arr(140, 70, 234, 70, "currentColor", 1) + t(140, 64, "0.25 m", "0.25 m", { w: 1 }) +
    lab(44, 98, 60, 128, "pivot", "điểm tựa"));

  function seesaw(left, right) {
    return rect(20, 92, 300, 7, BLUE, " fill-opacity=\"0.7\"") + path("M160 99 L148 124 L172 124 Z", GREY) +
      line(10, 124, 330, 124) + left + right;
  }
  var figSeesaw = svg("0 0 340 150",
    seesaw(circ(40, 72, 9, "#ffd8a8") + rect(32, 80, 16, 12, "#ffd8a8") + arr(40, 99, 40, 118) + t(46, 118, "600 N", "600 N", { a: "start", w: 1, c: RED }) + t(40, 56, "Marcus", "Marcus", { w: 1 }),
           circ(280, 70, 10, "#b2f2bb") + rect(271, 79, 18, 13, "#b2f2bb") + arr(280, 99, 280, 118) + t(286, 118, "800 N", "800 N", { a: "start", w: 1, c: RED }) + t(280, 54, "Arun", "Arun", { w: 1 })) +
    arr(100, 140, 40, 140, "currentColor", 1) + arr(100, 140, 160, 140, "currentColor", 1) + t(100, 136, "2 m", "2 m", { w: 1 }) +
    arr(220, 140, 160, 140, "currentColor", 1) + arr(220, 140, 280, 140, "currentColor", 1) + t(220, 136, "? m", "? m", { w: 1 }) +
    lab(160, 112, 196, 112, "pivot", "điểm tựa"));

  var figRig = svg("-50 0 450 170",
    rect(20, 140, 360, 8, BROWN, " fill-opacity=\"0.6\"") + line(60, 20, 60, 140, { w: 2 }) + line(340, 20, 340, 140, { w: 2 }) +
    rect(50, 136, 30, 4, GREY) + rect(330, 136, 30, 4, GREY) +
    rect(40, 56, 280, 7, "#fff3bf") + line(40, 50, 75, 50, { w: 2 }) + circ(66, 59, 4, "none") +
    rect(112, 50, 5, 18, GOLD) + line(117, 52, 117, 48) +
    circ(292, 66, 4, "none") + rect(286, 70, 12, 34, "#dee2e6", " rx=\"3\"") + line(292, 104, 292, 112) +
    rect(316, 40, 8, 74, "#e9ecef") + line(324, 50, 340, 50, { w: 2 }) +
    lab(60, 32, 30, 22, "clamp stand", "giá kẹp", "end") + lab(66, 64, 80, 100, "pivot", "điểm tựa", "start") +
    lab(70, 52, 110, 22, "loop of string taped to the rule", "vòng dây dán vào thước", "start") +
    lab(114, 66, 130, 96, "elastic band", "dây chun", "start") + lab(200, 59, 210, 36, "metre rule", "thước mét", "start") +
    lab(292, 86, 250, 110, "forcemeter", "lực kế", "end") + lab(320, 90, 355, 96, "ruler", "thước kẻ", "start") +
    lab(28, 144, 20, 162, "G-clamp holds the stand", "kẹp chữ G giữ giá", "start"));

  var figHandle = svg("0 0 220 130",
    rect(30, 10, 24, 110, "#dee2e6", " rx=\"12\"") + rect(40, 36, 140, 14, "#ced4da", " rx=\"7\"") + circ(42, 98, 4, "currentColor") +
    arr(168, 6, 168, 34) + t(176, 14, "4 N", "4 N", { a: "start", w: 1, c: RED }) +
    line(42, 50, 42, 66, { dash: "2 2" }) + line(168, 50, 168, 66, { dash: "2 2" }) +
    arr(105, 62, 44, 62, "currentColor", 1) + arr(105, 62, 166, 62, "currentColor", 1) + t(105, 76, "0.12 m", "0.12 m", { w: 1 }));

  S["3.4"] = {
    defs: {
      "turn": { en: "to move round a fixed point, like a door handle or a pedal", vi: "chuyển động quay quanh một điểm cố định, như tay nắm cửa hay bàn đạp" },
      "lever": { en: "an object that turns around a pivot when a force acts on it", vi: "vật quay quanh một điểm tựa khi có lực tác dụng" },
      "pivot": { en: "the point that a lever turns around", vi: "điểm mà đòn bẩy quay quanh" },
      "moment": { en: "the turning effect of a force: force × distance from the pivot", vi: "tác dụng làm quay của lực: lực × khoảng cách tới điểm tựa" },
      "newton metres": { en: "the unit of moment, N m (newtons × metres)", vi: "đơn vị của moment lực, N m (niutơn × mét)" }
    },
    blocks: [
      { h: { en: "Getting started", vi: "Khởi động" } },
      { q: [ { en: "In a group, list things that forces make turn – a door handle is one.", vi: "Theo nhóm, liệt kê những vật bị lực làm quay – tay nắm cửa là một ví dụ." } ] },

      { h: { en: "Turning effects of forces", vi: "Tác dụng làm quay của lực" } },
      { key: { en: "A force can make an object **turn**: the object is a **lever** and it turns about a **pivot**.", vi: "Lực có thể làm vật **quay (turn)**: vật đó là **đòn bẩy (lever)** và nó quay quanh **điểm tựa (pivot)**." }, ideas: [0, 1] },
      { pts: [
        { en: "Push a door handle down and it turns. Push a bicycle pedal and the crank arm turns.", vi: "Ấn tay nắm cửa xuống thì nó quay. Đạp bàn đạp xe đạp thì tay quay quay." },
        { en: "Pull on a door and it swings towards you. All of these are turning forces.", vi: "Kéo cánh cửa thì cửa quay về phía em. Tất cả đều là lực làm quay." },
        { en: "The thing that turns is called a lever; the point it turns around is the pivot.", vi: "Vật quay gọi là đòn bẩy; điểm nó quay quanh là điểm tựa." },
        { en: "Bending your arm: the forearm is the lever and the ==elbow is the pivot==.", vi: "Khi gập tay: cẳng tay là đòn bẩy và ==khuỷu tay là điểm tựa==." }
      ], ideas: [0, 1] },
      { fig: { svg: figLevers, caption: { en: "Lever and pivot: a bicycle pedal and a bending arm", vi: "Đòn bẩy và điểm tựa: bàn đạp xe đạp và cánh tay gập" }, wide: true } },

      { h: { en: "Calculating moments", vi: "Tính moment lực" } },
      { key: { en: "The **moment** of a force is its turning effect: ==moment = force × distance==.", vi: "**Moment** của lực là tác dụng làm quay của nó: ==moment = lực × khoảng cách==." }, ideas: [2, 3] },
      { pts: [
        { en: "A bigger force gives a bigger moment.", vi: "Lực càng lớn thì moment càng lớn." },
        { en: "A force further from the pivot gives a bigger moment.", vi: "Lực đặt càng xa điểm tựa thì moment càng lớn." },
        { en: "The distance is measured from the pivot to the place where the force acts.", vi: "Khoảng cách đo từ điểm tựa đến chỗ lực tác dụng." },
        { en: "Force is in newtons and distance in metres, so the unit is **newton metres**: ==N m== (capital N, small m).", vi: "Lực tính bằng niutơn, khoảng cách bằng mét, nên đơn vị là **niutơn mét (newton metres)**: ==N m== (N hoa, m thường)." }
      ], ideas: [2, 3, 4] },
      { pts: [
        { en: "Door: a 35 N pull, 0.8 m from the hinges (the pivot): moment = 35 × 0.8 = 28 N m.", vi: "Cánh cửa: lực kéo 35 N, cách bản lề (điểm tựa) 0.8 m: moment = 35 × 0.8 = 28 N m." },
        { en: "Arm: a 20 N weight held 0.25 m from the elbow: moment = 20 × 0.25 = 5 N m.", vi: "Cánh tay: quả nặng 20 N cầm cách khuỷu tay 0.25 m: moment = 20 × 0.25 = 5 N m." }
      ], ideas: [5] },
      { fig: { svg: figArm, caption: { en: "A 20 N weight held 0.25 m from the pivot (elbow)", vi: "Quả nặng 20 N cầm cách điểm tựa (khuỷu tay) 0.25 m" } } },

      { h: { en: "Balancing", vi: "Cân bằng" } },
      { key: { en: "A seesaw balances when the moments on the two sides of the pivot are ==equal and opposite==.", vi: "Bập bênh cân bằng khi moment ở hai bên điểm tựa ==bằng nhau và ngược chiều==." }, ideas: [6] },
      { pts: [
        { en: "A seesaw is a lever. People on each side make it turn one way, then the other, so they go up and down.", vi: "Bập bênh là một đòn bẩy. Người ngồi hai bên làm nó quay chiều này rồi chiều kia, nên họ lên xuống." },
        { en: "Marcus (600 N) sits 2 m from the pivot: 600 × 2 = 1200 N m. Arun (800 N) needs 1200 N m too.", vi: "Marcus (600 N) ngồi cách điểm tựa 2 m: 600 × 2 = 1200 N m. Arun (800 N) cũng cần 1200 N m." },
        { en: "distance = moment ÷ force = 1200 ÷ 800 = 1.5 m. The heavier person sits closer to the pivot.", vi: "khoảng cách = moment : lực = 1200 : 800 = 1.5 m. Người nặng hơn ngồi gần điểm tựa hơn." }
      ], ideas: [6] },
      { fig: { svg: figSeesaw, caption: { en: "Where must Arun sit to balance Marcus?", vi: "Arun phải ngồi ở đâu để cân bằng với Marcus?" }, wide: true } },
      { q: [
        { en: "What does 'moment' mean in physics? Write its equation and its unit.", vi: "'Moment' trong vật lí nghĩa là gì? Viết phương trình và đơn vị của nó." },
        { en: "Arun turns a nut with a spanner. Which push gives the largest moment in the right direction, and why?", vi: "Arun vặn đai ốc bằng cờ lê. Lực đẩy nào cho moment lớn nhất theo đúng chiều, vì sao?" },
        { en: "Sofia pushes a door handle with 4 N, 0.12 m from its pivot (drawing below). Find the moment.", vi: "Sofia ấn tay nắm cửa với lực 4 N, cách trục quay 0.12 m (hình dưới). Tính moment." },
        { en: "A brake lever needs 1.8 N m with the force 0.09 m from the pivot: find F. Zara (450 N) sits 1.5 m out; where must Sofia (500 N) sit?", vi: "Tay phanh cần 1.8 N m, lực đặt cách trục 0.09 m: tìm F. Zara (450 N) ngồi cách 1.5 m; Sofia (500 N) phải ngồi ở đâu?" }
      ] },
      { fig: { svg: figHandle, caption: { en: "A door handle pushed with 4 N (for the question)", vi: "Tay nắm cửa bị ấn với lực 4 N (dùng cho câu hỏi)" } } },

      { h: { en: "Activity 3.4.1: Identifying moments", vi: "Hoạt động 3.4.1: Nhận ra moment" } },
      { pts: [
        { en: "Cut out magazine pictures of things that work by moments – anything that turns when pushed or pulled.", vi: "Cắt tranh trên tạp chí cũ về những vật hoạt động nhờ moment – vật nào quay khi bị đẩy hay kéo." },
        { en: "Stick them on a large sheet, name each object and give the display a title.", vi: "Dán lên tờ giấy lớn, ghi tên từng vật và đặt tiêu đề cho bảng trưng bày." }
      ], ideas: [7] },

      { h: { en: "Think like a scientist: Calculating moments", vi: "Tư duy như nhà khoa học: Tính moment" } },
      { key: { en: "How does the force needed to pull a metre rule down change with the distance from the pivot?", vi: "Lực cần để kéo thước mét xuống thay đổi thế nào theo khoảng cách tới điểm tựa?" }, ideas: [8] },
      { fig: { svg: figRig, caption: { en: "The apparatus: a metre rule turning about a pivot", vi: "Bộ dụng cụ: thước mét quay quanh một điểm tựa" }, wide: true } },
      { pts: [
        { en: "Groups of 2–3: metre rule, forcemeter, two clamp stands, elastic band, ruler, string, sticky tape, G-clamp.", vi: "Nhóm 2–3 bạn: thước mét, lực kế, hai giá kẹp, dây chun, thước kẻ, dây, băng dính, kẹp chữ G." },
        { en: "Predict first: how will the force change as the forcemeter moves closer to the pivot?", vi: "Dự đoán trước: lực thay đổi thế nào khi lực kế dời lại gần điểm tựa?" }
      ], ideas: [8] },
      { pts: [
        { en: "Start with the forcemeter far from the pivot. Pull the rule down until it reads about 1 N and measure how far it moved.", vi: "Bắt đầu với lực kế xa điểm tựa. Kéo thước xuống đến khi chỉ khoảng 1 N và đo thước đã đi xuống bao nhiêu." },
        { en: "Pull down by that same amount each time, record the force, then move the forcemeter closer.", vi: "Mỗi lần kéo xuống đúng khoảng đó, ghi lực, rồi dời lực kế lại gần hơn." },
        { en: "Table: distances in metres, in increasing order. Graph: distance on the x-axis, force on the y-axis.", vi: "Bảng: khoảng cách theo mét, xếp tăng dần. Đồ thị: khoảng cách ở trục x, lực ở trục y." }
      ], ideas: [9] },
      { q: [
        { en: "How did you keep the experiment safe? Explain the pattern. Was your prediction right? How could you make it more accurate?", vi: "Em giữ an toàn thế nào? Giải thích quy luật. Dự đoán có đúng không? Làm sao để chính xác hơn?" }
      ] }
    ],
    extend: [
      { src: 0, icon: "🌍", tag: { en: "History", vi: "Lịch sử" },
        q: { en: "Could a lever really lift the Earth?", vi: "Đòn bẩy có thật sự nhấc được Trái Đất?" },
        a: { en: "Archimedes (about 250 BCE) said: give me a place to stand and I will move the Earth. With a long enough lever, ==a small force makes a huge moment==.", vi: "Archimedes (khoảng 250 TCN) nói: cho tôi một điểm tựa, tôi sẽ nhấc bổng Trái Đất. Với đòn bẩy đủ dài, lực nhỏ tạo moment rất lớn." } },
      { src: 1, icon: "🇻🇳", tag: { en: "Vietnam", vi: "Việt Nam" },
        q: { en: "How is a moment written in Vietnamese textbooks?", vi: "Sách Việt Nam viết moment lực thế nào?" },
        a: { en: "M = F × d, where d is the 'cánh tay đòn': the distance from the pivot to the line of the force. The unit is N.m.", vi: "M = F × d, với d là cánh tay đòn: khoảng cách từ trục quay đến giá của lực. Đơn vị N.m." } },
      { src: 2, icon: "✂️", tag: { en: "Everyday", vi: "Đời sống" },
        q: { en: "Where are levers around you?", vi: "Quanh em có những đòn bẩy nào?" },
        a: { en: "A carrying pole, scissors, a crowbar, an oar, a fishing rod. Bolt cutters have ==very long handles== so a small hand force gives a big moment.", vi: "Đòn gánh, cái kéo, xà beng, mái chèo, cần câu. Kéo cắt sắt có cán rất dài để lực tay nhỏ tạo moment lớn." } }
    ]
  };

  // ======================= 3.5 Pressure between solids (pages 99–105) =======================
  var figKnife = svg("0 0 380 140",
    rect(10, 100, 140, 30, "#e9c46a", " fill-opacity=\"0.6\"") + rect(190, 100, 140, 30, "#e9c46a", " fill-opacity=\"0.6\"") +
    t(80, 124, "modelling clay", "đất nặn", { s: 9 }) + t(260, 124, "modelling clay", "đất nặn", { s: 9 }) +
    path("M70 40 L90 40 L84 100 L76 100 Z", "#ced4da") + rect(70, 20, 20, 20, "#495057") +
    path("M244 40 L276 40 L272 100 L248 100 Z", "#ced4da") + rect(250, 20, 20, 20, "#495057") +
    arr(80, 2, 80, 20) + arr(260, 2, 260, 20) + t(86, 12, "force", "lực", { a: "start", s: 9, c: RED }) + t(266, 12, "same force", "cùng lực", { a: "start", s: 9, c: RED }) +
    lab(80, 100, 112, 80, "sharp: small area", "sắc: diện tích nhỏ") + lab(272, 100, 290, 80, "blunt: large area", "cùn: diện tích lớn") +
    t(80, 138, "high pressure – cuts", "áp suất lớn – cắt được", { s: 9, w: 1 }) + t(260, 138, "low pressure", "áp suất nhỏ", { s: 9, w: 1 }));

  var figPin = svg("0 0 330 130",
    path("M60 20 C60 10 100 10 100 20 L94 60 L120 70 L40 70 L66 60 Z", "#e03131", " fill-opacity=\"0.8\"") +
    line(80, 70, 80, 118, { w: 2 }) + path("M77 112 L80 124 L83 112 Z", "currentColor") +
    lab(100, 30, 140, 24, "large area:", "diện tích lớn:") + t(143, 37, "lower pressure on your finger", "áp suất nhỏ lên ngón tay", { a: "start", s: 9 }) +
    lab(82, 118, 140, 104, "sharp point: small area,", "mũi nhọn: diện tích nhỏ,") + t(143, 117, "high pressure", "áp suất lớn", { a: "start", s: 9 }) +
    arr(80, 0, 80, 12, RED, 1.6));

  var figUnits = svg("0 0 300 80",
    table(10, 5, [140, 140], [
      [{ en: "Area measured in", vi: "Diện tích đo bằng" }, { en: "Unit of pressure", vi: "Đơn vị áp suất" }],
      ["m²", "N/m²"], ["cm²", "N/cm²"], ["mm²", "N/mm²"]
    ], 17));

  var figFoot = svg("0 0 200 150",
    grid(20, 140, 120, 130, 12, 13) + path("M60 136 C40 134 38 100 44 80 C48 50 40 26 60 14 C80 4 100 18 100 44 C100 70 92 100 90 120 C88 134 76 138 60 136 Z", "#a5d8ff", " fill-opacity=\"0.5\" stroke-width=\"1.4\"") +
    lab(96, 60, 150, 50, "outline of", "đường viền") + t(153, 64, "one foot", "một bàn chân", { a: "start" }) +
    t(150, 100, "1 square", "1 ô", { a: "start", s: 9 }) + t(150, 111, "= 1 cm²", "= 1 cm²", { a: "start", s: 9 }));

  S["3.5"] = {
    defs: {
      "pressure": { en: "the pushing effect of a force on an area: force ÷ area", vi: "tác dụng đẩy (nén) của lực lên một diện tích: lực : diện tích" },
      "sharp": { en: "having a very thin edge or a fine point, so the contact area is small", vi: "có cạnh rất mỏng hoặc mũi rất nhọn, nên diện tích tiếp xúc nhỏ" },
      "surface area": { en: "the size of the surface that touches something, in m², cm² or mm²", vi: "độ lớn của bề mặt tiếp xúc với vật khác, đo bằng m², cm² hay mm²" },
      "newtons per metre squared": { en: "the unit of pressure, N/m²: newtons of force on each square metre", vi: "đơn vị áp suất, N/m²: số niutơn lực trên mỗi mét vuông" },
      "point": { en: "the sharp end of a nail or pin, with a very small area", vi: "đầu nhọn của đinh hay ghim, có diện tích rất nhỏ" }
    },
    blocks: [
      { h: { en: "Getting started", vi: "Khởi động" } },
      { q: [ { en: "A nail has a sharp end. List other things with sharp points or edges. What are they used for?", vi: "Chiếc đinh có một đầu nhọn. Kể thêm những vật có mũi nhọn hoặc cạnh sắc. Chúng dùng để làm gì?" } ] },

      { h: { en: "The pushing effect of a force", vi: "Tác dụng đẩy của lực" } },
      { key: { en: "**Pressure** is the ==pushing effect of a force== on an area.", vi: "**Áp suất (pressure)** là ==tác dụng đẩy của lực== lên một diện tích." }, ideas: [0] },
      { pts: [
        { en: "A knife cuts modelling clay because pushing down on it puts pressure on the clay.", vi: "Con dao cắt được đất nặn vì lực ấn xuống tạo áp suất lên đất." },
        { en: "Clay hard to cut? Push harder: a bigger force gives a bigger pressure.", vi: "Đất khó cắt? Ấn mạnh hơn: lực lớn hơn cho áp suất lớn hơn." },
        { en: "Or use a **sharp** knife: less **surface area** touches the clay, and a smaller area gives a bigger pressure.", vi: "Hoặc dùng dao **sắc (sharp)**: **diện tích bề mặt (surface area)** chạm đất nhỏ hơn, diện tích nhỏ hơn thì áp suất lớn hơn." }
      ], ideas: [0, 1] },
      { fig: { svg: figKnife, caption: { en: "The same force on a small area and on a large area", vi: "Cùng một lực trên diện tích nhỏ và trên diện tích lớn" }, wide: true } },
      { key: { en: "==pressure = force ÷ area==", vi: "==áp suất = lực : diện tích==" }, ideas: [2] },
      { pts: [
        { en: "Force is in newtons and area in square metres, so pressure is in **newtons per metre squared**, N/m².", vi: "Lực tính bằng niutơn, diện tích bằng mét vuông, nên áp suất tính bằng **niutơn trên mét vuông (newtons per metre squared)**, N/m²." },
        { en: "Small areas are often given in cm² or mm²; then the pressure is in N/cm² or N/mm².", vi: "Diện tích nhỏ thường cho theo cm² hoặc mm²; khi đó áp suất tính bằng N/cm² hoặc N/mm²." }
      ], ideas: [2, 3] },
      { fig: { svg: figUnits, caption: { en: "The unit of pressure follows the unit of area", vi: "Đơn vị áp suất theo đơn vị diện tích" } } },

      { h: { en: "Large areas and small areas", vi: "Diện tích lớn và diện tích nhỏ" } },
      { key: { en: "A large area spreads a force and ==lowers the pressure==; a small area ==raises it==.", vi: "Diện tích lớn làm lực trải ra và ==giảm áp suất==; diện tích nhỏ ==tăng áp suất==." }, ideas: [4] },
      { pts: [
        { en: "A camel's big feet spread its weight over a large area, so the pressure on the sand is low and it does not sink.", vi: "Bàn chân to của lạc đà trải trọng lượng lên diện tích lớn, nên áp suất lên cát nhỏ và nó không lún." },
        { en: "Each nail on a bed of nails has a sharp **point**, but the weight is shared by hundreds of nails, so each one presses very little.", vi: "Mỗi chiếc đinh trên giường đinh có **mũi nhọn (point)**, nhưng trọng lượng chia cho hàng trăm đinh, nên mỗi đinh ép rất ít." },
        { en: "A drawing pin: the tiny point raises the pressure so it goes into wood or card; the wide head lowers it on your finger.", vi: "Đinh ghim: mũi rất nhỏ làm tăng áp suất nên cắm được vào gỗ hay bìa; đầu rộng làm giảm áp suất lên ngón tay." },
        { en: "Scissors: the cutting edge of each blade has a tiny area, so the pressure is high and cutting is easier.", vi: "Kéo: cạnh cắt của mỗi lưỡi có diện tích rất nhỏ, nên áp suất lớn và cắt dễ hơn." }
      ], ideas: [4, 5, 6] },
      { fig: { svg: figPin, caption: { en: "A drawing pin: a small area at one end, a large area at the other", vi: "Đinh ghim: một đầu diện tích nhỏ, đầu kia diện tích lớn" } } },

      { h: { en: "Calculating pressure", vi: "Tính áp suất" } },
      { pts: [
        { en: "Elephant: weight 50 000 N on four feet of total area 0.4 m². Pressure = 50 000 ÷ 0.4 = 125 000 N/m².", vi: "Con voi: trọng lượng 50 000 N trên bốn bàn chân tổng diện tích 0.4 m². Áp suất = 50 000 : 0.4 = 125 000 N/m²." },
        { en: "Bicycle and rider: 1000 N shared by two tyres, so 500 N each. Each tyre touches 5 cm²: 500 ÷ 5 = 100 N/cm².", vi: "Xe đạp và người: 1000 N chia cho hai lốp, mỗi lốp 500 N. Mỗi lốp chạm đất 5 cm²: 500 : 5 = 100 N/cm²." },
        { en: "The unit comes from the area: m² gives N/m², cm² gives N/cm².", vi: "Đơn vị theo diện tích: m² cho N/m², cm² cho N/cm²." }
      ], ideas: [7] },
      { pts: [
        { en: "Rearranged: ==force = pressure × area==.", vi: "Biến đổi: ==lực = áp suất × diện tích==." },
        { en: "A nail point of 1.5 mm² needs 50 N/mm² to enter wood, so the hammer must push with 50 × 1.5 = 75 N.", vi: "Mũi đinh 1.5 mm² cần 50 N/mm² để đi vào gỗ, nên búa phải đẩy với lực 50 × 1.5 = 75 N." }
      ], ideas: [8] },
      { q: [
        { en: "Write the pressure equation. Use it to explain why a nail is sharp and why snow shoes are wide and flat.", vi: "Viết phương trình áp suất. Dùng nó giải thích vì sao đinh nhọn và giày đi tuyết rộng, phẳng." },
        { en: "A 60 N box rests on 0.5 m². A car of 8000 N stands on four tyres of 150 cm² each. Find the pressures.", vi: "Cái hộp 60 N đặt trên 0.5 m². Ô tô 8000 N đứng trên bốn lốp, mỗi lốp 150 cm². Tính các áp suất." },
        { en: "A thumb tack touches the wall with 0.5 mm² and needs 40 N/mm². What force is needed?", vi: "Đinh bấm chạm tường 0.5 mm² và cần 40 N/mm². Cần lực bao nhiêu?" }
      ] },

      { h: { en: "Think like a scientist: Calculating pressure", vi: "Tư duy như nhà khoa học: Tính áp suất" } },
      { key: { en: "Find the pressure a person puts on the floor from their weight and the area of their feet.", vi: "Tìm áp suất một người tác dụng lên sàn từ trọng lượng và diện tích bàn chân." }, ideas: [9] },
      { pts: [
        { en: "Groups of 2–3: a person who agrees to be weighed (or knows their mass), bathroom scales, squared paper, a pencil.", vi: "Nhóm 2–3 bạn: một người đồng ý được cân (hoặc biết khối lượng), cân sức khỏe, giấy kẻ ô, bút chì." },
        { en: "Change mass to weight: weight in N = mass in kg × 10 N/kg.", vi: "Đổi khối lượng ra trọng lượng: trọng lượng (N) = khối lượng (kg) × 10 N/kg." },
        { en: "Draw round one foot (shoes on is fine) on squared paper and count the squares to find its area in cm².", vi: "Vẽ theo viền một bàn chân (đi giày cũng được) trên giấy kẻ ô và đếm ô để tìm diện tích theo cm²." }
      ], ideas: [9] },
      { fig: { svg: figFoot, caption: { en: "Count the squares inside the outline to find the area", vi: "Đếm các ô trong đường viền để tìm diện tích" } } },
      { pts: [
        { en: "Work out the pressure standing on both feet, then on one foot, then on the front of one foot (on tiptoe).", vi: "Tính áp suất khi đứng hai chân, rồi một chân, rồi trên phần mũi một bàn chân (kiễng chân)." },
        { en: "Then think about lying down: how could you find the contact area?", vi: "Rồi nghĩ đến lúc nằm: làm sao tìm được diện tích tiếp xúc?" }
      ], ideas: [10] },
      { q: [
        { en: "Explain the difference between standing on two feet and on one. Which everyday activity puts you on the front of one foot?", vi: "Giải thích sự khác nhau giữa đứng hai chân và một chân. Hoạt động hằng ngày nào khiến em chỉ đứng trên mũi một bàn chân?" },
        { en: "Predict how the pressure changes when the person lies down, and explain why.", vi: "Dự đoán áp suất thay đổi thế nào khi người đó nằm xuống, và giải thích." }
      ] }
    ],
    extend: [
      { src: 0, icon: "🇻🇳", tag: { en: "Vietnam", vi: "Việt Nam" },
        q: { en: "What is the pascal?", vi: "Pascal là gì?" },
        a: { en: "Vietnamese textbooks write p = F ÷ S and measure pressure in pascals (Pa): ==1 Pa = 1 N/m²==. So 125 000 N/m² = 125 000 Pa.", vi: "Sách Việt Nam viết p = F : S và đo áp suất bằng pascal (Pa): 1 Pa = 1 N/m². Vậy 125 000 N/m² = 125 000 Pa." } },
      { src: 1, icon: "🚜", tag: { en: "Machines", vi: "Máy móc" },
        q: { en: "Why do tanks and diggers have wide tracks?", vi: "Vì sao xe tăng và máy xúc có bánh xích rộng?" },
        a: { en: "Wide tracks ==spread the weight==, lowering the pressure so they can cross soft ground. A road roller does the opposite: its great weight presses the road flat.", vi: "Bánh xích rộng trải trọng lượng ra, giảm áp suất nên đi được trên đất mềm. Xe lu thì ngược lại: trọng lượng lớn nén chặt mặt đường." } },
      { src: 2, icon: "🔪", tag: { en: "Everyday", vi: "Đời sống" },
        q: { en: "Why do we sharpen knives?", vi: "Vì sao phải mài dao?" },
        a: { en: "Sharpening makes the edge thinner, so the contact area shrinks. The same push of your hand then gives ==a much higher pressure==.", vi: "Mài làm lưỡi mỏng đi, diện tích tiếp xúc nhỏ lại. Cùng một lực tay mà áp suất lớn hơn nhiều." } }
    ]
  };

  // ======================= 3.6 Pressure in liquids and gases (pages 106–113) =======================
  var figDam = svg("0 0 320 172",
    path("M150 20 L170 20 L200 150 L150 150 Z", "#ced4da") +
    rect(20, 28, 130, 122, BLUE, " fill-opacity=\"0.35\" stroke=\"none\"") + line(20, 28, 150, 28, { w: 0.8 }) +
    path("M170 55 Q190 58 196 78", "none", " stroke=\"" + BLUE + "\" stroke-width=\"2\"") +
    path("M196 120 Q250 122 280 150", "none", " stroke=\"" + BLUE + "\" stroke-width=\"3.5\"") +
    lab(160, 22, 120, 10, "dam wall", "tường đập", "end") + t(80, 70, "water", "nước", { c: BLUE }) +
    t(205, 60, "less force", "lực yếu hơn", { a: "start", s: 9 }) + t(245, 116, "more force", "lực mạnh hơn", { a: "start", s: 9 }) +
    arr(10, 40, 10, 140, "currentColor", 1) + t(4, 166, "depth", "độ sâu", { a: "start", s: 9 }) +
    lab(190, 140, 230, 148, "wider at the bottom", "dày hơn ở đáy"));

  function dots(cx, cy, rx, ry, n, seed) {
    var s = "", k = seed || 1;
    for (var i = 0; i < n; i++) {
      k = (k * 9301 + 49297) % 233280; var a = k / 233280 * 6.283;
      k = (k * 9301 + 49297) % 233280; var r = Math.sqrt(k / 233280) * 0.85;
      var x = cx + Math.cos(a) * rx * r, y = cy + Math.sin(a) * ry * r;
      k = (k * 9301 + 49297) % 233280; var b = k / 233280 * 6.283;
      s += "<circle cx=\"" + x.toFixed(1) + "\" cy=\"" + y.toFixed(1) + "\" r=\"3\" fill=\"" + BLUE + "\"/>" +
        "<line x1=\"" + x.toFixed(1) + "\" y1=\"" + y.toFixed(1) + "\" x2=\"" + (x + Math.cos(b) * 9).toFixed(1) + "\" y2=\"" + (y + Math.sin(b) * 9).toFixed(1) + "\" stroke=\"" + BLUE + "\" stroke-width=\"0.8\"/>";
    }
    return s;
  }
  var figBalloon = svg("0 0 400 160",
    "<ellipse cx=\"70\" cy=\"80\" rx=\"34\" ry=\"40\" fill=\"" + GREEN + "\" fill-opacity=\"0.3\" stroke=\"currentColor\" stroke-width=\"0.8\"/>" + dots(70, 80, 34, 40, 8, 3) +
    "<ellipse cx=\"215\" cy=\"76\" rx=\"62\" ry=\"68\" fill=\"" + GREEN + "\" fill-opacity=\"0.3\" stroke=\"currentColor\" stroke-width=\"0.8\"/>" + dots(215, 76, 62, 68, 26, 7) +
    arr(115, 80, 145, 80, "currentColor", 1.2) + t(130, 72, "blow in", "thổi vào", { s: 9 }) +
    t(70, 136, "few particles", "ít hạt", { s: 9 }) + t(215, 156, "more particles, more collisions", "nhiều hạt, nhiều va chạm", { s: 9 }) +
    lab(277, 76, 287, 76, "wall of the container", "thành bình chứa", "start"));

  var figAtmos = svg("-30 0 430 170",
    "<defs><linearGradient id=\"u3pg-air\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#a5d8ff\" stop-opacity=\"0.1\"/><stop offset=\"1\" stop-color=\"#4dabf7\" stop-opacity=\"0.8\"/></linearGradient></defs>" +
    rect(40, 10, 160, 130, "url(#u3pg-air)", " stroke=\"none\"") + path("M40 140 L80 118 L110 140 Z", BROWN) + rect(40, 140, 160, 8, BLUE, " fill-opacity=\"0.6\"") +
    lab(200, 144, 215, 150, "sea level: highest pressure", "mực nước biển: áp suất lớn nhất") +
    lab(200, 12, 215, 14, "about 400 km: top of the atmosphere", "khoảng 400 km: đỉnh khí quyển") +
    arr(30, 140, 30, 20, "currentColor", 1) + t(26, 80, "altitude", "độ cao", { a: "end", s: 9 }) +
    t(120, 60, "fewer particles in 1 m³", "ít hạt hơn trong 1 m³", { s: 9 }) + t(120, 72, "less air above", "ít không khí phía trên", { s: 9 }) +
    t(120, 160, "about 100 000 N/m² at sea level", "khoảng 100 000 N/m² ở mực nước biển", { s: 9, w: 1 }));

  var figCan = svg("0 0 300 140",
    rect(50, 30, 44, 96, "#c08552", " rx=\"4\"") + rect(64, 18, 16, 12, ORANGE) + line(72, 4, 72, 18, { w: 1.5 }) +
    path("M200 30 L244 30 L236 70 L246 126 L206 126 L214 84 Z", "#c08552") + rect(214, 18, 16, 12, ORANGE) + line(222, 4, 222, 18, { w: 1.5 }) +
    [[40, 60], [104, 60], [40, 100], [104, 100]].map(function (p) { return arr(p[0] < 72 ? p[0] - 14 : p[0] + 14, p[1], p[0] < 72 ? p[0] - 2 : p[0] + 2, p[1], RED, 1.3); }).join("") +
    t(72, 138, "air inside = air outside", "khí trong = khí ngoài", { s: 9 }) +
    [[194, 50], [250, 50], [196, 100], [256, 100]].map(function (p) { return arr(p[0] < 222 ? p[0] - 22 : p[0] + 22, p[1], p[0] < 222 ? p[0] - 2 : p[0] + 2, p[1], RED, 2.5); }).join("") +
    t(225, 138, "air pumped out: crushed", "rút hết khí: bị bóp bẹp", { s: 9 }) + t(150, 90, "→", "→", { s: 16 }));

  var figBottle = svg("0 0 200 150",
    path("M70 24 L70 34 C56 40 54 52 54 60 L54 140 L106 140 L106 60 C106 52 104 40 90 34 L90 24 Z", "#e9ecef") + rect(68, 14, 24, 10, "#ced4da") +
    circ(106, 72, 2, "currentColor") + circ(106, 98, 2, "currentColor") + circ(106, 124, 2, "currentColor") +
    "<line x1=\"150\" y1=\"98\" x2=\"108\" y2=\"72\" stroke=\"currentColor\" stroke-width=\"0.7\"/><line x1=\"150\" y1=\"98\" x2=\"108\" y2=\"98\" stroke=\"currentColor\" stroke-width=\"0.7\"/><line x1=\"150\" y1=\"98\" x2=\"108\" y2=\"124\" stroke=\"currentColor\" stroke-width=\"0.7\"/>" +
    t(154, 101, "holes", "lỗ", { a: "start" }));

  var figDepthGraph = svg("0 0 200 140",
    axes(40, 110, 140, 95, "Depth in liquid", "Độ sâu trong chất lỏng", "Pressure", "Áp suất") +
    line(40, 110, 170, 22, { w: 1.4 }));

  S["3.6"] = {
    defs: {
      "depth": { en: "how far down below the surface of a liquid (or of the air) something is", vi: "khoảng cách xuống dưới bề mặt chất lỏng (hoặc không khí)" },
      "collide": { en: "to crash into something; gas particles collide with the walls of their container", vi: "va vào vật khác; hạt khí va chạm với thành bình chứa" },
      "container": { en: "anything that holds a liquid or a gas, e.g. a balloon, a tyre or a bottle", vi: "vật chứa chất lỏng hay chất khí, ví dụ quả bóng, lốp xe hay cái chai" },
      "altitude": { en: "height above sea level", vi: "độ cao so với mực nước biển" },
      "sea level": { en: "the level of the surface of the sea, used as zero height", vi: "mức mặt nước biển, dùng làm độ cao bằng 0" },
      "atmospheric pressure": { en: "the pressure of the air around us; about 100 000 N/m² at sea level", vi: "áp suất của không khí quanh ta; khoảng 100 000 N/m² ở mực nước biển" }
    },
    blocks: [
      { h: { en: "Getting started", vi: "Khởi động" } },
      { q: [ { en: "Draw how the particles are arranged in a liquid and in a gas.", vi: "Vẽ cách sắp xếp các hạt trong chất lỏng và trong chất khí." } ] },

      { h: { en: "Pressure in liquids", vi: "Áp suất trong chất lỏng" } },
      { key: { en: "Pressure in a liquid ==increases with depth==.", vi: "Áp suất trong chất lỏng ==tăng theo độ sâu==." }, ideas: [0] },
      { pts: [
        { en: "Behind a dam the water reaches nearly to the top. Water comes out at two levels.", vi: "Sau tường đập, nước gần tới đỉnh. Nước phun ra ở hai mức." },
        { en: "Water near the top comes out with less force; water lower down comes out with more force.", vi: "Nước gần đỉnh phun ra yếu hơn; nước ở thấp hơn phun ra mạnh hơn." },
        { en: "So the wall is built wider at the bottom, where the water pressure is greatest.", vi: "Vì thế tường được xây dày hơn ở đáy, nơi áp suất của nước lớn nhất." }
      ], ideas: [0] },
      { fig: { svg: figDam, caption: { en: "A dam: deeper water pushes harder", vi: "Tường đập: nước càng sâu đẩy càng mạnh" }, wide: true } },

      { h: { en: "Pressure and depth in liquids", vi: "Áp suất và độ sâu trong chất lỏng" } },
      { pts: [
        { en: "The deeper you go (greater **depth**), the more liquid there is above you.", vi: "Càng xuống sâu (**độ sâu (depth)** càng lớn), phía trên em càng có nhiều chất lỏng." },
        { en: "Gravity gives that liquid weight, which pushes on the particles below, so the force on them grows.", vi: "Lực hấp dẫn cho lượng chất lỏng đó trọng lượng, đè lên các hạt bên dưới, nên lực lên chúng tăng." },
        { en: "Liquid particles move randomly in all directions, so the pressure at one point is ==the same in every direction==.", vi: "Hạt chất lỏng chuyển động hỗn loạn theo mọi hướng, nên áp suất tại một điểm ==như nhau theo mọi hướng==." }
      ], ideas: [1, 2] },

      { h: { en: "Pressure in gases", vi: "Áp suất trong chất khí" } },
      { key: { en: "Gas particles **collide** with the walls of their **container**; many small forces on an area make pressure.", vi: "Hạt khí **va chạm (collide)** với thành **bình chứa (container)**; nhiều lực nhỏ trên một diện tích tạo nên áp suất." }, ideas: [3] },
      { pts: [
        { en: "An open, flat balloon holds a little air at the same pressure as the air outside.", vi: "Quả bóng xẹp, hở miệng chứa một ít không khí, áp suất bằng không khí bên ngoài." },
        { en: "Blowing adds gas particles. They move randomly and hit the balloon's wall; each hit pushes with a tiny force.", vi: "Thổi vào là thêm hạt khí. Chúng chuyển động hỗn loạn và đập vào thành bóng; mỗi lần đập đẩy một lực rất nhỏ." },
        { en: "More particles mean more collisions, a bigger force and ==a higher pressure==, so the balloon is pushed outwards.", vi: "Nhiều hạt hơn thì nhiều va chạm hơn, lực lớn hơn và ==áp suất lớn hơn==, nên thành bóng bị đẩy ra ngoài." },
        { en: "A flat tyre has low pressure and cannot hold up the car. Pumping in air raises the pressure and the tyre supports it.", vi: "Lốp xẹp có áp suất thấp, không đỡ nổi xe. Bơm thêm khí làm áp suất tăng và lốp đỡ được xe." }
      ], ideas: [3, 4] },
      { fig: { svg: figBalloon, caption: { en: "Blowing up a balloon adds particles that hit the wall", vi: "Thổi bóng là thêm hạt khí đập vào thành bóng" }, wide: true } },

      { h: { en: "Pressure and depth in gases", vi: "Áp suất và độ sâu trong chất khí" } },
      { key: { en: "**Atmospheric pressure** is highest at **sea level** and falls as **altitude** increases.", vi: "**Áp suất khí quyển (atmospheric pressure)** lớn nhất ở **mực nước biển (sea level)** và giảm khi **độ cao (altitude)** tăng." }, ideas: [5, 6] },
      { pts: [
        { en: "Gas pressure also increases with depth. Altitude means height above sea level.", vi: "Áp suất chất khí cũng tăng theo độ sâu. Độ cao là chiều cao so với mực nước biển." },
        { en: "The air of the atmosphere reaches about 400 km up, so at sea level it is at its deepest.", vi: "Không khí của khí quyển lên tới khoảng 400 km, nên ở mực nước biển nó «sâu» nhất." },
        { en: "Higher up there are fewer particles in each 1 m³, and less air above you, so the pressure is lower.", vi: "Lên cao, mỗi 1 m³ có ít hạt hơn và phía trên có ít không khí hơn, nên áp suất thấp hơn." },
        { en: "At sea level it is about ==100 000 N/m²== – like two big elephants on every square metre! We live in it, so we do not notice.", vi: "Ở mực nước biển khoảng ==100 000 N/m²== – như hai con voi lớn trên mỗi mét vuông! Ta sống trong đó nên không để ý." }
      ], ideas: [5, 6] },
      { fig: { svg: figAtmos, caption: { en: "The atmosphere is deepest, and its pressure highest, at sea level", vi: "Khí quyển «sâu» nhất và áp suất lớn nhất ở mực nước biển" }, wide: true } },

      { h: { en: "Effects of atmospheric pressure", vi: "Tác dụng của áp suất khí quyển" } },
      { pts: [
        { en: "At first the pressure inside a metal can equals the pressure outside.", vi: "Lúc đầu áp suất trong bình kim loại bằng áp suất bên ngoài." },
        { en: "Pump the air out: the inside pressure drops close to zero, the outside stays the same, and the air outside ==crushes the can==.", vi: "Rút khí ra: áp suất bên trong gần bằng 0, bên ngoài không đổi, và không khí bên ngoài ==bóp bẹp bình==." }
      ], ideas: [7] },
      { fig: { svg: figCan, caption: { en: "A metal can before and after the air is pumped out", vi: "Bình kim loại trước và sau khi rút hết khí" } } },

      { h: { en: "Pressure and temperature in gases", vi: "Áp suất và nhiệt độ trong chất khí" } },
      { key: { en: "Heating a gas makes its particles faster, so their collisions push harder: ==the pressure rises==.", vi: "Đun nóng chất khí làm hạt chuyển động nhanh hơn, va chạm mạnh hơn: ==áp suất tăng==." }, ideas: [8] },
      { pts: [
        { en: "A pressure cooker has a sealed lid. When the water boils the steam cannot escape, so the pressure and the temperature go up.", vi: "Nồi áp suất có nắp kín. Khi nước sôi, hơi không thoát ra được nên áp suất và nhiệt độ tăng." },
        { en: "A weight on the lid controls the pressure, and valves let steam out once the right pressure is reached.", vi: "Quả nặng trên nắp điều chỉnh áp suất, và các van cho hơi thoát ra khi đạt áp suất cần thiết." }
      ], ideas: [8] },
      { q: [
        { en: "Why must deep-sea submarines be very strong? Why is a dam wall thicker at the bottom?", vi: "Vì sao tàu ngầm lặn sâu phải rất chắc? Vì sao tường đập dày hơn ở đáy?" },
        { en: "Use the sketch graph below: explain its pattern, and say what happens to the pressure when the depth doubles.", vi: "Dùng đồ thị phác họa dưới đây: giải thích quy luật, và cho biết áp suất thế nào khi độ sâu tăng gấp đôi." },
        { en: "A fish is in water. Is the pressure on it caused by the water beside, all around, above or below it?", vi: "Con cá ở trong nước. Áp suất lên nó do nước bên cạnh, xung quanh, phía trên hay phía dưới gây ra?" },
        { en: "Marcus's basketball: what causes the pressure inside, what does more air do, and why is it higher on a hot day? Why does a can collapse around a vacuum?", vi: "Quả bóng rổ của Marcus: điều gì gây áp suất bên trong, thêm khí thì sao, vì sao ngày nóng áp suất cao hơn? Vì sao bình bẹp khi bên trong là chân không?" }
      ] },
      { fig: { svg: figDepthGraph, caption: { en: "Sketch graph: pressure and depth in a liquid (for the question)", vi: "Đồ thị phác họa: áp suất và độ sâu trong chất lỏng (dùng cho câu hỏi)" } } },

      { h: { en: "Think like a scientist: Observing the effects of pressure", vi: "Tư duy như nhà khoa học: Quan sát tác dụng của áp suất" } },
      { key: { en: "Part 1: a bottle with three holes shows how pressure in water depends on depth.", vi: "Phần 1: chai có ba lỗ cho thấy áp suất trong nước phụ thuộc độ sâu thế nào." }, ideas: [9] },
      { pts: [
        { en: "Groups of 2–3: an empty 1–2 litre plastic bottle, adhesive tape, a tool to make small holes, a tray or sink.", vi: "Nhóm 2–3 bạn: chai nhựa rỗng 1–2 lít, băng dính, dụng cụ đục lỗ nhỏ, khay hoặc bồn rửa." },
        { en: "Make three small holes of the same size at different heights. Predict what will happen, then cover them with one strip of tape.", vi: "Đục ba lỗ nhỏ cùng cỡ ở ba độ cao. Dự đoán điều sẽ xảy ra, rồi dán một miếng băng che cả ba lỗ." },
        { en: "Stand the bottle in the tray, fill it with water (no lid), pull off the tape and watch.", vi: "Đặt chai vào khay, đổ đầy nước (không đậy nắp), bóc băng dính và quan sát." }
      ], ideas: [9] },
      { fig: { svg: figBottle, caption: { en: "A plastic bottle with three holes at different heights", vi: "Chai nhựa có ba lỗ ở ba độ cao khác nhau" } } },
      { pts: [
        { en: "Part 2: leave an open bottle and its lid somewhere warm for 5–10 minutes, then screw the lid on there without squeezing.", vi: "Phần 2: để chai mở nắp và cái nắp ở chỗ ấm 5–10 phút, rồi vặn nắp ngay tại đó mà không bóp chai." },
        { en: "Put it somewhere cold (a fridge) for 15–20 minutes and observe the bottle.", vi: "Đặt chai vào chỗ lạnh (tủ lạnh) 15–20 phút rồi quan sát." }
      ], ideas: [10] },
      { q: [
        { en: "Did Part 1 match your prediction? Draw and explain it using pressure.", vi: "Phần 1 có khớp dự đoán không? Vẽ và giải thích bằng áp suất." },
        { en: "Part 2: draw the bottle before and after. What happened to the air pressure inside, and why? Predict the result going from cold to warm.", vi: "Phần 2: vẽ chai trước và sau. Áp suất không khí trong chai thay đổi thế nào, vì sao? Dự đoán khi làm từ lạnh sang ấm." }
      ] }
    ],
    extend: [
      { src: 0, icon: "🌊", tag: { en: "Record", vi: "Kỉ lục" },
        q: { en: "How quickly does pressure grow as you dive?", vi: "Lặn xuống thì áp suất tăng nhanh cỡ nào?" },
        a: { en: "About 100 000 N/m² more for every 10 m – one whole atmosphere. At the bottom of the Mariana Trench (nearly 11 km) it is ==over 1000 times== the pressure at the surface.", vi: "Cứ sâu thêm khoảng 10 m thì tăng khoảng 100 000 N/m² – bằng cả áp suất khí quyển. Ở đáy rãnh Mariana (gần 11 km), áp suất lớn hơn ở mặt nước hơn 1000 lần." } },
      { src: 1, icon: "🇻🇳", tag: { en: "Vietnam", vi: "Việt Nam" },
        q: { en: "What formula do Vietnamese textbooks use for liquid pressure?", vi: "Sách Việt Nam dùng công thức nào cho áp suất chất lỏng?" },
        a: { en: "p = d × h: d is the specific weight of the liquid (N/m³) and h is the depth (m). ==Deeper means more pressure==.", vi: "p = d × h: d là trọng lượng riêng của chất lỏng (N/m³), h là độ sâu (m). Càng sâu áp suất càng lớn." } },
      { src: 2, icon: "🏔️", tag: { en: "Vietnam", vi: "Việt Nam" },
        q: { en: "Does water boil at 100 °C on top of Fansipan?", vi: "Trên đỉnh Fansipan nước có sôi ở 100 °C không?" },
        a: { en: "No. At about 3143 m the air pressure is low, so water boils at about 90 °C. A pressure cooker does the opposite – water boils ==above 100 °C==, so bones soften fast.", vi: "Không. Ở khoảng 3143 m áp suất không khí thấp, nước sôi ở khoảng 90 °C. Nồi áp suất thì ngược lại – nước sôi trên 100 °C nên ninh xương nhanh nhừ." } }
    ]
  };

  // ======================= 3.7 Particles on the move (pages 114–125) =======================
  // two flasks joined by a tap; nb/nr = blue/red particles on the left, the rest on the right
  function flasks(y, open, lb, lr, rb, rr, seed) {
    var s = circ(50, y, 34, "none") + circ(150, y, 34, "none") + rect(84, y - 5, 32, 10, "none") +
      rect(94, y - 12, 12, 24, open ? "#dee2e6" : "#868e96", " rx=\"2\"");
    var k = seed;
    function put(cx, n, col) {
      for (var i = 0; i < n; i++) {
        k = (k * 9301 + 49297) % 233280; var a = k / 233280 * 6.283;
        k = (k * 9301 + 49297) % 233280; var r = Math.sqrt(k / 233280) * 28;
        s += "<circle cx=\"" + (cx + Math.cos(a) * r).toFixed(1) + "\" cy=\"" + (y + Math.sin(a) * r).toFixed(1) + "\" r=\"3\" fill=\"" + col + "\"/>";
      }
    }
    put(50, lb, BLUE); put(50, lr, RED); put(150, rb, BLUE); put(150, rr, RED);
    return s;
  }
  var figDiffuse = svg("0 -12 400 262",
    flasks(42, false, 16, 0, 0, 16, 11) + t(200, 30, "1  tap closed", "1  van đóng", { a: "start", w: 1 }) +
    t(200, 44, "blue: high on the left, zero on the right", "xanh: cao bên trái, bằng 0 bên phải", { a: "start", s: 9 }) +
    t(200, 56, "red: high on the right, zero on the left", "đỏ: cao bên phải, bằng 0 bên trái", { a: "start", s: 9 }) +
    flasks(125, true, 13, 3, 3, 13, 23) + t(200, 113, "2  tap opened: the gases diffuse", "2  mở van: các khí khuếch tán", { a: "start", w: 1 }) +
    t(200, 127, "some particles pass through at random", "một số hạt ngẫu nhiên đi qua van", { a: "start", s: 9 }) +
    flasks(208, true, 8, 8, 8, 8, 37) + t(200, 196, "3  completely diffused", "3  khuếch tán hoàn toàn", { a: "start", w: 1 }) +
    t(200, 210, "equal concentrations on both sides", "nồng độ hai bên bằng nhau", { a: "start", s: 9 }) +
    t(200, 222, "particles still keep moving", "các hạt vẫn tiếp tục chuyển động", { a: "start", s: 9 }) +
    lab(100, 30, 100, 6, "tap", "van", "above"));

  function glass(x, level) {
    var s = path("M" + x + " 20 L" + (x + 36) + " 20 L" + (x + 33) + " 90 L" + (x + 3) + " 90 Z", "#e7f5ff");
    if (level === 1) s += circ(x + 18, 32, 6, BLUE, " fill-opacity=\"0.9\" stroke=\"none\"");
    if (level === 2) s += path("M" + (x + 8) + " 28 C" + (x + 30) + " 26 " + (x + 30) + " 56 " + (x + 18) + " 62 C" + (x + 6) + " 58 " + (x + 4) + " 40 " + (x + 8) + " 28 Z", BLUE, " fill-opacity=\"0.6\" stroke=\"none\"");
    if (level === 3) s += path("M" + (x + 4) + " 26 L" + (x + 32) + " 26 L" + (x + 31) + " 80 L" + (x + 6) + " 80 Z", BLUE, " fill-opacity=\"0.4\" stroke=\"none\"");
    if (level === 4) s += path("M" + (x + 2) + " 22 L" + (x + 34) + " 22 L" + (x + 33) + " 89 L" + (x + 3) + " 89 Z", BLUE, " fill-opacity=\"0.3\" stroke=\"none\"");
    return s;
  }
  var figInk = svg("0 0 300 120",
    glass(10, 1) + glass(80, 2) + glass(150, 3) + glass(220, 4) +
    arr(50, 55, 76, 55, "currentColor", 1) + arr(120, 55, 146, 55, "currentColor", 1) + arr(190, 55, 216, 55, "currentColor", 1) +
    t(28, 106, "ink added", "nhỏ mực", { s: 9 }) + t(98, 106, "spreading", "lan ra", { s: 9 }) + t(168, 106, "spreading", "lan ra", { s: 9 }) + t(238, 106, "evenly spread", "đều khắp", { s: 9 }) +
    t(150, 12, "high concentration → low concentration", "nồng độ cao → nồng độ thấp", { s: 9, w: 1 }));

  var figSmell = svg("0 0 320 110",
    rect(10, 70, 60, 18, "#868e96", " rx=\"4\"") + t(40, 104, "cooking food", "thức ăn đang nấu", { s: 9 }) +
    [[30, 60], [45, 52], [55, 62], [40, 45], [60, 48], [50, 38], [80, 50], [95, 40], [110, 55], [140, 42], [170, 60], [210, 45], [260, 52]].map(function (p) {
      return "<circle cx=\"" + p[0] + "\" cy=\"" + p[1] + "\" r=\"3\" fill=\"" + ORANGE + "\"/>";
    }).join("") +
    arr(80, 20, 290, 20, "currentColor", 1) + t(80, 14, "strong smell", "mùi mạnh", { a: "start", s: 9 }) + t(290, 14, "faint smell", "mùi nhạt", { a: "end", s: 9 }) +
    t(190, 90, "higher concentration closer to the source", "càng gần nguồn nồng độ càng cao", { s: 9 }));

  var figBalance = svg("0 0 300 152",
    rect(140, 40, 20, 80, BROWN, " fill-opacity=\"0.7\"") + rect(110, 120, 80, 10, "#dee2e6") + circ(150, 36, 5, "currentColor") +
    line(70, 36, 230, 36, { w: 3 }) + line(80, 36, 80, 80, { w: 0.6 }) + line(220, 36, 220, 80, { w: 0.6 }) +
    path("M60 80 Q80 92 100 80 Z", "#adb5bd") + path("M200 80 Q220 92 240 80 Z", "#adb5bd") +
    rect(70, 66, 20, 14, GOLD) + rect(210, 66, 20, 14, "#ced4da") +
    t(80, 104, "unknown weight", "vật chưa biết", { s: 9 }) + t(220, 104, "known weights", "quả cân đã biết", { s: 9 }) +
    lab(150, 36, 185, 14, "pivot", "điểm tựa") + t(150, 148, "equal distances from the pivot", "khoảng cách tới điểm tựa bằng nhau", { s: 9 }));

  S["3.7"] = {
    defs: {
      "concentration": { en: "the number of particles in a particular volume", vi: "số hạt có trong một thể tích nhất định" }
    },
    blocks: [
      { h: { en: "Getting started", vi: "Khởi động" } },
      { q: [
        { en: "How can you smell food cooking when you are some distance from it?", vi: "Vì sao đứng cách xa vẫn ngửi thấy mùi thức ăn đang nấu?" },
        { en: "Pour orange juice into water: why does all of the liquid turn orange in the end?", vi: "Rót nước cam vào nước: vì sao cuối cùng cả cốc đều có màu cam?" }
      ] },

      { h: { en: "Mixing gases", vi: "Trộn chất khí" } },
      { key: { en: "Diffusion: the overall random movement of particles from ==higher to lower **concentration**==.", vi: "Khuếch tán: sự chuyển động hỗn loạn chung của các hạt từ ==nơi có **nồng độ (concentration)** cao đến nơi thấp==." }, ideas: [1] },
      { pts: [
        { en: "Gas particles move randomly: both their speed and their direction are random.", vi: "Hạt chất khí chuyển động hỗn loạn: cả tốc độ lẫn hướng đều ngẫu nhiên." },
        { en: "Put two gases in one container and each spreads out to fill it. This movement is called diffusion.", vi: "Cho hai khí vào một bình thì mỗi khí lan ra lấp đầy bình. Chuyển động này gọi là sự khuếch tán." },
        { en: "Concentration means how many particles there are in a certain volume.", vi: "Nồng độ là số hạt có trong một thể tích nhất định." }
      ], ideas: [0, 1] },
      { fig: { svg: figDiffuse, caption: { en: "Two gases diffusing through an open tap", vi: "Hai chất khí khuếch tán qua van mở" }, wide: true } },
      { pts: [
        { en: "Tap closed: blue gas only on the left, red gas only on the right.", vi: "Van đóng: khí xanh chỉ ở bên trái, khí đỏ chỉ ở bên phải." },
        { en: "Tap open: at random, some particles of each gas pass through, so each gas spreads into the other flask.", vi: "Mở van: một số hạt của mỗi khí ngẫu nhiên đi qua, nên mỗi khí lan sang bình kia." },
        { en: "In the end both gases have equal concentrations on both sides, and ==diffusion stops==.", vi: "Cuối cùng nồng độ mỗi khí ở hai bên bằng nhau, và ==khuếch tán dừng lại==." },
        { en: "But the particles themselves ==never stop moving==.", vi: "Nhưng bản thân các hạt ==không bao giờ ngừng chuyển động==." }
      ], ideas: [2, 3] },

      { h: { en: "Smelling food", vi: "Ngửi thấy mùi thức ăn" } },
      { pts: [
        { en: "Heating food turns some of its particles into gas. They move randomly and spread through the air by diffusion.", vi: "Đun nóng làm một số hạt trong thức ăn thành khí. Chúng chuyển động hỗn loạn và lan trong không khí bằng khuếch tán." },
        { en: "The smell is stronger nearer the food, where the concentration of particles is higher. Many animals find food this way.", vi: "Càng gần thức ăn mùi càng mạnh, vì nồng độ hạt cao hơn. Nhiều loài vật tìm thức ăn theo cách này." }
      ], ideas: [4] },
      { fig: { svg: figSmell, caption: { en: "Food particles diffuse through the air", vi: "Hạt từ thức ăn khuếch tán trong không khí" } } },

      { h: { en: "Mixing liquids", vi: "Trộn chất lỏng" } },
      { pts: [
        { en: "Liquid particles also move at random, so diffusion happens in liquids too.", vi: "Hạt chất lỏng cũng chuyển động hỗn loạn, nên khuếch tán cũng xảy ra trong chất lỏng." },
        { en: "A drop of blue ink spreads from high to low concentration until it is ==evenly spread== through the water.", vi: "Một giọt mực xanh lan từ nơi nồng độ cao đến nơi thấp cho đến khi ==đều khắp== nước." }
      ], ideas: [5] },
      { fig: { svg: figInk, caption: { en: "Blue ink diffusing through water", vi: "Mực xanh khuếch tán trong nước" }, wide: true } },

      { h: { en: "Speed of diffusion", vi: "Tốc độ khuếch tán" } },
      { key: { en: "Diffusion is faster with a ==bigger difference in concentration== and a ==higher temperature==.", vi: "Khuếch tán nhanh hơn khi ==chênh lệch nồng độ lớn hơn== và ==nhiệt độ cao hơn==." }, ideas: [6] },
      { pts: [
        { en: "Hotter particles move faster, so they spread out faster.", vi: "Hạt nóng hơn chuyển động nhanh hơn, nên lan ra nhanh hơn." },
        { en: "Tea spreads through hot water faster than through cold water.", vi: "Trà lan trong nước nóng nhanh hơn trong nước lạnh." }
      ], ideas: [6] },
      { q: [
        { en: "Zara smells her mother's perfume from across the room. Which idea about particles explains it, and which changes would make it reach her sooner?", vi: "Zara ngửi thấy nước hoa của mẹ từ phía bên kia phòng. Ý nào về hạt giải thích điều đó, và thay đổi nào giúp mùi tới nhanh hơn?" },
        { en: "Say what diffusion means. Compare the concentrations of two kinds of particle in two containers of the same volume.", vi: "Nêu ý nghĩa của khuếch tán. So sánh nồng độ hai loại hạt trong hai bình cùng thể tích." },
        { en: "Sofia adds water to orange squash. How does the colour spread? Is she right that the particles stop moving once it has spread?", vi: "Sofia đổ nước vào nước cam đặc. Màu lan ra thế nào? Bạn ấy nói hạt ngừng chuyển động khi màu hết lan – có đúng không?" },
        { en: "Which cause diffusion: milk in coffee, sand in water, salty water in pure water, gas escaping from a cylinder, small rocks thrown in the air?", vi: "Trường hợp nào có khuếch tán: sữa vào cà phê, cát vào nước, nước muối vào nước tinh khiết, khí thoát từ bình, ném sỏi lên không?" }
      ] },

      { h: { en: "Activity 3.7.1: Watching diffusion", vi: "Hoạt động 3.7.1: Quan sát khuếch tán" } },
      { pts: [
        { en: "You need a clear container (a 200 cm³ beaker or larger), water, ink or food dye, a dropper pipette, a glass tube or straw.", vi: "Cần bình trong suốt (cốc 200 cm³ trở lên), nước, mực hoặc phẩm màu, ống nhỏ giọt, ống thủy tinh hoặc ống hút." },
        { en: "Fill it with warm water and let it settle. Gently add 1–2 drops of ink at the bottom so it does not squirt and mix.", vi: "Đổ nước ấm và để yên. Nhẹ nhàng nhỏ 1–2 giọt mực xuống đáy để mực không phun ra và trộn lẫn." },
        { en: "Watch, describe it in your own words and draw a labelled series of pictures. Predict what hotter water would do.", vi: "Quan sát, mô tả bằng lời của em và vẽ chuỗi hình có chú thích. Dự đoán điều gì xảy ra với nước nóng hơn." }
      ], ideas: [7] },

      { h: { en: "Think like a scientist: Temperature and the speed of diffusion", vi: "Tư duy như nhà khoa học: Nhiệt độ và tốc độ khuếch tán" } },
      { pts: [
        { en: "Groups of 2–3: three or more identical beakers with equal volumes of water at different temperatures; record each temperature.", vi: "Nhóm 2–3 bạn: ba cốc giống nhau trở lên, cùng thể tích nước ở các nhiệt độ khác nhau; ghi nhiệt độ từng cốc." },
        { en: "Gently add a little dye to the bottom of each, coldest first, and time until it has spread right through.", vi: "Nhỏ nhẹ một ít phẩm màu xuống đáy từng cốc, cốc lạnh nhất trước, và bấm giờ đến khi màu lan khắp cốc." }
      ], ideas: [8] },
      { q: [
        { en: "Describe and explain the trend. Why use the same volume of water each time? Suggest two improvements.", vi: "Mô tả và giải thích xu hướng. Vì sao dùng cùng thể tích nước? Đề xuất hai cải tiến." }
      ] },

      { h: { en: "Project: Making a balance for weighing", vi: "Dự án: Làm chiếc cân" } },
      { key: { en: "A balance is in balance when the two moments are ==equal and opposite==.", vi: "Chiếc cân thăng bằng khi hai moment ==bằng nhau và ngược chiều==." }, ideas: [9] },
      { pts: [
        { en: "Early balances needed equal weights: the unknown on one side, known weights added to the other until it balanced.", vi: "Cân thời xưa cần trọng lượng bằng nhau: vật chưa biết một bên, thêm quả cân đã biết bên kia cho đến khi cân bằng." },
        { en: "Each side's weight makes a moment. With equal distances from the pivot, the moments match when the weights match.", vi: "Trọng lượng mỗi bên tạo một moment. Khi khoảng cách tới điểm tựa bằng nhau, hai moment bằng nhau khi hai trọng lượng bằng nhau." },
        { en: "Your task: build a balance that weighs many objects ==without changing the known weight== (e.g. a metre rule, a triangular prism, one known weight).", vi: "Nhiệm vụ: làm cân đo được nhiều vật ==mà không đổi quả cân đã biết== (ví dụ thước mét, lăng trụ tam giác, một quả cân)." },
        { en: "Remember: weight is a force, not a mass, and a moment depends on the distance from the pivot.", vi: "Nhớ: trọng lượng là lực, không phải khối lượng, và moment phụ thuộc khoảng cách tới điểm tựa." }
      ], ideas: [9] },
      { fig: { svg: figBalance, caption: { en: "An early balance with equal arms", vi: "Cân thời xưa có hai cánh tay đòn bằng nhau" } } }
    ],
    extend: [
      { src: 0, icon: "🫁", tag: { en: "Your body", vi: "Cơ thể em" },
        q: { en: "Does diffusion happen inside your body?", vi: "Khuếch tán có xảy ra trong cơ thể em không?" },
        a: { en: "Yes. Oxygen diffuses from the air sacs in your lungs (high concentration) into the blood (low concentration), and carbon dioxide goes ==the other way==.", vi: "Có. Oxygen khuếch tán từ phế nang (nồng độ cao) vào máu (nồng độ thấp), còn carbon dioxide đi theo chiều ngược lại." } },
      { src: 1, icon: "🍈", tag: { en: "Vietnam", vi: "Việt Nam" },
        q: { en: "Where do you notice diffusion around you?", vi: "Em thấy khuếch tán ở đâu quanh mình?" },
        a: { en: "Durian smell filling a coach, incense filling a house, potassium permanganate turning a whole basin purple ==without stirring==.", vi: "Mùi sầu riêng lan khắp xe khách, mùi hương trầm lan khắp nhà, thuốc tím nhuộm tím cả chậu nước dù không khuấy." } },
      { src: 2, icon: "🔬", tag: { en: "History", vi: "Lịch sử" },
        q: { en: "What did Robert Brown see in 1827?", vi: "Năm 1827 Robert Brown đã thấy gì?" },
        a: { en: "Pollen grains in water jiggling all the time – evidence that water particles are ==always moving at random== and bumping into them (Brownian motion).", vi: "Hạt phấn hoa trong nước run rẩy không ngừng – bằng chứng các hạt nước luôn chuyển động hỗn loạn va vào chúng (chuyển động Brown)." } }
    ]
  };

  (window.GAME_PAGE = window.GAME_PAGE || []).push({ book: "s8", unit: 3, sections: S });
})();

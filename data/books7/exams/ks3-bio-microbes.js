// 📝 KS3 Biology topic questions (Access Tuition) — part "Microorganisms" (KS3-Microorganisms QP + MS). Format: EXAM_GUIDE.md.
// Retold in our own words, with thinking hints (never the answer) and links to the lesson idea (idea = 0-based index in
// section.learn) or its "Going further" box. Keys, accepted forms and mark-scheme points follow the official mark scheme.
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };
  const txt = function (label, answer, accept) { return { type: "text", label: label, answer: answer, accept: accept || [] }; };
  const mc = function (label, choices, answer) { return { type: "mc", label: label, choices: choices, answer: answer }; };
  const num = function (label, answer, tol, unit) { return { type: "num", label: label, answer: answer, tol: tol || 0, unit: unit || "" }; };
  const A = function (tVi, tEn, wVi, wEn) { return { text: T(tVi, tEn), why: T(wVi, wEn) }; };
  const P = function (vi, en, kw) { return { pt: T(vi, en), kw: kw }; };
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const SVG = function (svg, vi, en) { return { type: "svg", svg: svg, caption: T(vi, en) }; };

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "ks3-bio"; });
  if (!ex) { ex = { id: "ks3-bio", book: "s7", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("KS3 Sinh học — câu hỏi theo chủ đề", "KS3 Biology — topic questions");
  ex.note = T("Câu hỏi luyện theo chủ đề (nguồn: Access Tuition), chọn phần hợp với chương trình lớp 7.",
    "Topic practice questions (source: Access Tuition), the parts that fit Stage 7.");

  // ---- Redrawn paper material (line drawings, currentColor so they follow the theme) ----
  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size, bold) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + (bold ? " font-weight='bold'" : "") + ">" + s + "</text>";
  };
  const ln = function (x1, y1, x2, y2, more) { return "<line x1='" + x1 + "' y1='" + y1 + "' x2='" + x2 + "' y2='" + y2 + "'" + (more || "") + "/>"; };
  const r1 = function (v) { return Math.round(v * 10) / 10; };
  const arrow = function (x1, y1, x2, y2) {
    const a = Math.atan2(y2 - y1, x2 - x1);
    const w1 = [r1(x2 - 8 * Math.cos(a - 0.4)), r1(y2 - 8 * Math.sin(a - 0.4))], w2 = [r1(x2 - 8 * Math.cos(a + 0.4)), r1(y2 - 8 * Math.sin(a + 0.4))];
    return ln(x1, y1, x2, y2) + "<path d='M" + w1.join(",") + " L" + x2 + "," + y2 + " L" + w2.join(",") + "' fill='currentColor'/>";
  };
  const polyline = function (pts, more) { return "<polyline points='" + pts.map(function (p) { return r1(p[0]) + "," + r1(p[1]); }).join(" ") + "'" + (more || "") + "/>"; };
  const SHADE = " fill='currentColor' fill-opacity='0.3' stroke='none'";
  // axes: origin (ox, oy), x ticks [value, label] mapped by fx, y ticks by fy; labels drawn by the caller
  const axes = function (ox, oy, w, h, xt, yt, fx, fy) {
    let s = arrow(ox, oy, ox + w, oy) + arrow(ox, oy, ox, oy - h);
    xt.forEach(function (t) { s += ln(fx(t), oy, fx(t), oy + 4) + tx(fx(t), oy + 16, t, "middle", 11); });
    yt.forEach(function (t) { s += ln(ox - 4, fy(t), ox, fy(t)) + tx(ox - 7, fy(t) + 4, t, "end", 11); });
    return s;
  };
  // a smooth line through points (Catmull-Rom → cubic Bézier)
  const smooth = function (pts) {
    let d = "M" + r1(pts[0][0]) + "," + r1(pts[0][1]);
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += " C" + r1(p1[0] + (p2[0] - p0[0]) / 6) + "," + r1(p1[1] + (p2[1] - p0[1]) / 6) + " " + r1(p2[0] - (p3[0] - p1[0]) / 6) + "," + r1(p2[1] - (p3[1] - p1[1]) / 6) + " " + r1(p2[0]) + "," + r1(p2[1]);
    }
    return "<path d='" + d + "' stroke-width='2'/>";
  };

  // Q1: the dentist's leaflet as a flow of four boxes
  const Q1_LEAFLET = (function () {
    let s = SVG0(340, 150);
    const box = function (x, y, w, l1, l2) { return "<rect x='" + x + "' y='" + y + "' width='" + w + "' height='40' rx='4'/>" + tx(x + w / 2, y + 17, l1, "middle", 12) + tx(x + w / 2, y + 32, l2, "middle", 12); };
    s += tx(170, 16, "How plaque causes tooth decay", "middle", 13, true);
    s += box(10, 28, 140, "Plaque forms on the", "surface of teeth.") + arrow(150, 48, 186, 48) + box(188, 28, 140, "Bacteria live and", "breed in plaque.");
    s += arrow(240, 68, 150, 96) + box(10, 98, 150, "Bacteria use sugar", "to produce acid.") + arrow(160, 118, 196, 118) + box(198, 98, 130, "Acid causes", "tooth decay.");
    return s + "</svg>";
  })();
  // Q1(c): a tooth (stained plaque shaded) under grid A (big squares) and grid B (9 × 9 small squares of 1 mm²)
  const Q1_GRIDS = (function () {
    const tooth = "M2.3,0.8 L6.7,0.8 Q7.6,1.1 7.7,2.4 L7.6,7.4 Q7.6,8.5 6.6,8.5 L2.4,8.5 Q1.4,8.5 1.4,7.4 L1.3,2.4 Q1.4,1.1 2.3,0.8 Z";
    const plaque = [[2.4, 0.9], [6.6, 0.9], [7.3, 1.6], [7.5, 3.0], [7.5, 4.0], [7.0, 4.1], [6.6, 3.3], [6.0, 3.5], [5.6, 2.7], [5.0, 2.3], [4.4, 2.7],
      [3.8, 3.1], [3.2, 4.0], [2.6, 3.7], [2.2, 4.5], [1.5, 4.9], [1.5, 2.2], [1.8, 1.4]];
    const one = function (ox, oy, k, n, label) {   // k = px per grid unit (1 mm); n = how many mm one drawn square is
      let g = "<g transform='translate(" + ox + " " + oy + ") scale(" + k + ")'>";
      g += "<polygon points='" + plaque.map(function (p) { return p.join(","); }).join(" ") + "' fill='currentColor' fill-opacity='0.35' stroke='none'/>";
      g += "<path d='" + tooth + "' stroke-width='" + r1(1.6 / k * 10) / 10 + "'/>";
      for (let i = 0; i <= 9; i += n) g += "<line x1='" + i + "' y1='0' x2='" + i + "' y2='9' stroke-width='" + r1(1 / k * 10) / 10 + "'/><line x1='0' y1='" + i + "' x2='9' y2='" + i + "' stroke-width='" + r1(1 / k * 10) / 10 + "'/>";
      return g + "</g>" + tx(ox + 4.5 * k, oy + 9 * k + 20, label, "middle", 14, true);
    };
    let s = SVG0(340, 200);
    s += one(14, 8, 16, 3, "A") + one(184, 8, 16, 1, "B");
    return s + "</svg>";
  })();

  // Q2: graph 1 (pH of milk at room temperature) and graph 2 (Jane's predicted number of live bacteria)
  const Q2_PH = (function () {
    const fx = function (d) { return 60 + d * 48; }, fy = function (p) { return 190 - p * 20; };
    let s = SVG0(340, 230);
    for (let p = 1; p <= 8; p++) s += ln(60, fy(p), 300, fy(p), " stroke-width='0.5' stroke-opacity='0.5'");
    for (let d = 1; d <= 5; d++) s += ln(fx(d), 30, fx(d), 190, " stroke-width='0.5' stroke-opacity='0.5'");
    s += axes(60, 190, 260, 170, [0, 1, 2, 3, 4, 5], [0, 1, 2, 3, 4, 5, 6, 7, 8], fx, fy);
    const pts = [[0, 6.5], [1, 6.1], [2, 5.8], [3, 4.6], [4, 3.7], [5, 3.1]].map(function (p) { return [fx(p[0]), fy(p[1])]; });
    s += polyline(pts, " stroke-width='1.8'");
    pts.forEach(function (p) { s += "<path d='M" + (p[0] - 4) + "," + (p[1] - 4) + " l8,8 m0,-8 l-8,8' stroke-width='1.2'/>"; });
    s += tx(22, 110, "pH", "middle", 13, true) + tx(180, 222, "time (days)", "middle", 12, true);
    s += ln(276, 122, 262, 84, " stroke-width='0.8'") + tx(262, 66, "milk at room", "middle", 11) + tx(262, 79, "temperature", "middle", 11);
    return s + "</svg>";
  })();
  const Q2_BACT = (function () {
    const fx = function (d) { return 70 + d * 46; };
    let s = SVG0(340, 200);
    s += axes(70, 160, 260, 150, [0, 1, 2, 3, 4, 5], [], fx, function () { return 0; });
    s += smooth([[fx(0), 150], [fx(1), 128], [fx(1.8), 60], [fx(2.5), 28], [fx(3.2), 60], [fx(4), 128], [fx(5), 154]]);
    s += tx(32, 70, "number", "middle", 12, true) + tx(32, 84, "of live", "middle", 12, true) + tx(32, 98, "bacteria", "middle", 12, true);
    s += tx(185, 192, "time (days)", "middle", 12, true) + ln(fx(4.3), 140, 292, 80, " stroke-width='0.8'") + tx(292, 62, "milk at room", "middle", 11) + tx(292, 75, "temperature", "middle", 11);
    return s + "</svg>";
  })();

  // Q3(c): Sara's graph of volume of dough after 30 minutes against water-bath temperature
  const Q3_GRAPH = (function () {
    const fx = function (t) { return 70 + t * 2.5; }, fy = function (v) { return 180 - (v - 60) * 7.5; };
    let s = SVG0(340, 225);
    for (let t = 10; t <= 100; t += 10) s += ln(fx(t), 30, fx(t), 180, " stroke-width='0.4' stroke-opacity='0.5'");
    for (let v = 62; v <= 80; v += 2) s += ln(70, fy(v), 320, fy(v), " stroke-width='0.4' stroke-opacity='0.5'");
    s += axes(70, 180, 260, 160, [0, 20, 40, 60, 80, 100], [60, 65, 70, 75, 80], fx, fy);
    const pts = [[30, 66], [45, 73], [60, 77], [75, 71], [90, 60]].map(function (p) { return [fx(p[0]), fy(p[1])]; });
    s += smooth(pts);
    pts.forEach(function (p) { s += "<path d='M" + (p[0] - 4) + "," + (p[1] - 4) + " l8,8 m0,-8 l-8,8' stroke-width='1.3'/>"; });
    s += tx(24, 90, "volume", "middle", 10, true) + tx(24, 102, "of dough", "middle", 10, true) + tx(24, 114, "after 30", "middle", 10, true) + tx(24, 126, "min", "middle", 10, true) + tx(24, 138, "(cm³)", "middle", 10, true);
    s += tx(195, 216, "temperature of water bath (°C)", "middle", 12, true);
    return s + "</svg>";
  })();

  // Q5: a clinical thermometer with a scale from 35 to 42 °C
  const Q5_THERMO = (function () {
    let s = SVG0(340, 110);
    s += "<path d='M40,48 H316 Q328,48 328,60 Q328,72 316,72 H40' stroke-width='1.4'/>";
    s += "<ellipse cx='26' cy='60' rx='16' ry='9' fill='currentColor' fill-opacity='0.5'/><path d='M40,57 H60 L66,59 H78' stroke-width='1.2'/>" + "<rect x='42' y='57.5' width='36' height='5' fill='currentColor' stroke='none'/>";
    for (let t = 35; t <= 42; t += 0.5) {
      const x = 74 + (t - 35) * 33.5;
      s += ln(x, 48, x, t % 1 === 0 ? 58 : 54, " stroke-width='0.9'");
      if (t % 1 === 0) s += tx(x, 70, t, "middle", 11);
    }
    s += tx(330, 44, "°C", "end", 11) + ln(300, 46, 312, 24, " stroke-width='0.8'") + tx(336, 18, "glass", "end", 12);
    s += ln(22, 70, 14, 96, " stroke-width='0.8'") + tx(6, 106, "liquid", "start", 12);
    return s + "</svg>";
  })();

  // Q8: number of people with measles per 100 000 people, 1950–1981; the programme started in 1967
  const Q8_MEASLES = (function () {
    const v = [4.2, 6.1, 4.3, 5.6, 1.8, 7.0, 1.9, 6.4, 2.8, 5.6, 1.9, 7.9, 2.1, 6.2, 3.4, 5.3, 3.7, 4.7, 2.4, 1.8, 3.3, 1.6, 1.7, 1.4, 1.4, 0.8, 1.7, 1.2, 0.9, 1.5, 0.6, 0.9];
    const fx = function (y) { return 70 + (y - 1950) * 8; }, fy = function (n) { return 180 - n * 18; };
    let s = SVG0(340, 230);
    s += axes(70, 180, 265, 160, [1950, 1960, 1970, 1980], [0, 2, 4, 6, 8], fx, fy);
    s += polyline(v.map(function (n, i) { return [fx(1950 + i), fy(n)]; }), " stroke-width='1.4'");
    s += ln(fx(1967), 180, fx(1967), 34, " stroke-dasharray='3 3' stroke-width='0.9'") + tx(fx(1967), 16, "national immunisation", "middle", 11) + tx(fx(1967), 29, "programme started here", "middle", 11);
    s += tx(32, 92, "people", "middle", 11, true) + tx(32, 105, "with", "middle", 11, true) + tx(32, 118, "measles", "middle", 11, true) + tx(32, 131, "per", "middle", 11, true) + tx(32, 144, "100 000", "middle", 11, true);
    s += tx(200, 220, "year", "middle", 12, true);
    return s + "</svg>";
  })();

  // Q10: a virus — a six-sided protein wall with coiled genetic material inside, no nucleus
  const Q10_VIRUS = (function () {
    let s = SVG0(340, 130);
    const hex = function (r) { const p = []; for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + k * Math.PI / 3; p.push([r1(90 + r * Math.cos(a)), r1(65 + r * Math.sin(a))]); } return "<polygon points='" + p.map(function (q) { return q.join(","); }).join(" ") + "'/>"; };
    s += hex(58) + hex(52);
    s += "<path d='M64,56 c8,-14 20,4 10,10 c-10,6 -14,-12 2,-16 c14,-4 18,14 6,18 c-10,4 -2,16 10,10 c12,-6 6,-20 -4,-14 M76,76 c-12,2 -14,12 -2,14 c12,2 18,-8 8,-14 c10,0 22,-2 16,-14 c-6,-10 -16,0 -10,8' stroke-width='1.2'/>";
    s += ln(146, 40, 196, 40, " stroke-width='0.8'") + tx(200, 44, "protein wall", "start", 13);
    s += ln(112, 76, 196, 76, " stroke-width='0.8'") + tx(200, 80, "genetic material", "start", 13);
    return s + "</svg>";
  })();

  // Q11: the Petri dish at the start and two days later (clear ring round the spot-lotion disc)
  const Q11_DISHES = (function () {
    const ring = function (x, y, r) { return "M" + (x - r) + "," + y + " a" + r + "," + r + " 0 1,0 " + 2 * r + ",0 a" + r + "," + r + " 0 1,0 " + -2 * r + ",0 Z "; };
    const dish = function (x, op, holes) {   // shaded jelly with see-through holes (discs, clear area), then the outlines
      return "<path fill-rule='evenodd' d='" + ring(x, 84, 56) + holes.map(function (h) { return ring(x + h[0], 84 + h[1], h[2]); }).join("") + "' fill='currentColor' fill-opacity='" + op + "' stroke='none'/>" +
        "<circle cx='" + x + "' cy='84' r='56'/>";
    };
    let s = SVG0(340, 180);
    s += dish(64, 0.12, [[18, -22, 10], [-18, 22, 10]]) + "<circle cx='82' cy='62' r='10'/><circle cx='46' cy='106' r='10'/>";
    s += dish(276, 0.4, [[18, -22, 20], [-18, 22, 10]]) + "<circle cx='294' cy='62' r='10'/><circle cx='294' cy='62' r='20' stroke-dasharray='2 2' stroke-width='0.8'/><circle cx='258' cy='106' r='10'/>";
    s += tx(170, 22, "disc soaked in", "middle", 10) + tx(170, 33, "spot-lotion", "middle", 10) + ln(90, 56, 134, 28, " stroke-width='0.8'") + ln(206, 28, 286, 56, " stroke-width='0.8'");
    s += tx(170, 66, "clear area", "middle", 10) + ln(200, 62, 276, 70, " stroke-width='0.8'");
    s += tx(170, 92, "surface covered", "middle", 10) + tx(170, 103, "with bacteria", "middle", 10) + ln(100, 96, 128, 96, " stroke-width='0.8'") + ln(212, 96, 240, 96, " stroke-width='0.8'");
    s += tx(170, 132, "disc soaked", "middle", 10) + tx(170, 143, "in water", "middle", 10) + ln(55, 110, 136, 136, " stroke-width='0.8'") + ln(204, 136, 266, 110, " stroke-width='0.8'");
    s += tx(64, 172, "at the start", "middle", 12, true) + tx(276, 172, "two days later", "middle", 12, true);
    return s + "</svg>";
  })();

  // Q12: number of harmful bacteria in the body against time; sandwich eaten on day 0, antibiotics started on day 1
  const Q12_GRAPH = (function () {
    const fx = function (d) { return 80 + d * 24; };
    let s = SVG0(340, 220);
    s += axes(80, 160, 255, 150, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], [], fx, function () { return 0; });
    s += tx(76, 164, "0", "end", 11);
    s += smooth([[fx(0), 110], [fx(0.4), 60], [fx(0.8), 26], [fx(1.2), 22], [fx(2.2), 44], [fx(3.5), 90], [fx(5), 132], [fx(6.3), 154], [fx(7.2), 160]]);
    s += tx(36, 70, "number of", "middle", 11, true) + tx(36, 83, "harmful", "middle", 11, true) + tx(36, 96, "bacteria in", "middle", 11, true) + tx(36, 109, "the body", "middle", 11, true);
    s += tx(fx(8.5), 196, "time (days)", "middle", 12, true);
    s += arrow(fx(0), 196, fx(0), 180) + arrow(fx(1), 196, fx(1), 180) + tx(fx(0) - 6, 210, "sandwich eaten", "middle", 10) + tx(fx(1) + 34, 196, "antibiotics", "start", 10) + tx(fx(1) + 34, 208, "started", "start", 10);
    return s + "</svg>";
  })();

  const MICROBES = ["bacteria", "bacterium", "fungi", "fungus", "virus", "viruses", "protozoa", "protozoan", "vi khuẩn", "nấm", "vi nấm", "nấm mốc", "mould", "mold", "động vật nguyên sinh", "salmonella"];

  ex.parts.push({ id: "microbes", order: 4, title: T("Vi sinh vật", "Microorganisms"),
    paper: T("Bỏ câu 4(a), 6(a), 7, 8(b): ngoài chương trình lớp 7 (di truyền, chức năng của nước trong cơ thể, hô hấp kị khí và enzyme, kháng thể qua nhau thai/sữa mẹ).",
      "Skipped 4(a), 6(a), 7 and 8(b): beyond Stage 7 (genetics, the jobs of water in the body, anaerobic respiration and enzymes, antibodies passed through the placenta or milk)."),
    questions: [
    // ---------------- Q1 ----------------
    { id: "MICQ1", topic: T("Mảng bám răng và sâu răng", "Plaque and tooth decay"),
      stim: [TXT("Tờ rơi của nha sĩ giải thích mảng bám (plaque) gây sâu răng thế nào:", "The dentist's leaflet explains how plaque causes tooth decay:"),
        SVG(Q1_LEAFLET, "Tờ rơi: mảng bám → vi khuẩn sống, sinh sản → dùng đường tạo acid → acid gây sâu răng.", "The leaflet: plaque → bacteria live and breed → use sugar to make acid → acid causes decay.")], items: [
      { id: "a1", marks: 2, ask: T("(a)(i) Dùng tờ rơi, giải thích vì sao bớt mảng bám thì bớt sâu răng.", "(a)(i) Using the leaflet, explain how less plaque can mean less tooth decay."),
        think: [T("Đi theo các mũi tên của tờ rơi từ ô đầu tới ô cuối. Mảng bám là «nhà» của ai?", "Follow the leaflet's arrows from the first box to the last. Whose 'home' is the plaque?"),
          T("Ít «nhà» thì có ít vi khuẩn hơn hay nhiều hơn? Khi đó thứ gây sâu răng được tạo ra nhiều hay ít? Hai điểm = hai bước của chuỗi này.", "Less 'home' means more bacteria or fewer? Then is more or less of the thing that causes decay made? Two marks = two steps of this chain.")],
        links: [L(8, "8.2", 8), X(7, "7.4"), L(7, "7.1", 2)],
        answer: A("Ít mảng bám thì ít chỗ cho vi khuẩn sống và sinh sản, nên có ít vi khuẩn hơn; ít vi khuẩn dùng đường thì ít acid được tạo ra, nên răng ít bị sâu.",
          "Less plaque means fewer places for bacteria to live and breed, so there are fewer bacteria; fewer bacteria using sugar means less acid is produced, so there is less tooth decay.",
          "Bài 8.2, ý 9: vi khuẩn trong miệng tạo ra acid; Mở rộng 7.4: vi khuẩn biến đường thành acid. Tờ rơi nối: mảng bám → vi khuẩn → acid → sâu răng. Cắt bớt mắt xích đầu (mảng bám) thì mắt xích sau giảm theo: ít vi khuẩn, ít acid.",
          "Lesson 8.2, idea 9: bacteria in the mouth make acid; Going further 7.4: bacteria turn sugar into acid. The leaflet links plaque → bacteria → acid → decay. Cut the first link (plaque) and the next ones shrink: fewer bacteria, less acid."),
        scheme: [P("ít vi khuẩn hơn (vi khuẩn không có chỗ sống, sinh sản)", "fewer bacteria (nowhere for them to live and breed)", ["fewer bacteria", "less bacteria", "no bacteria", "nowhere", "ít vi khuẩn", "không có chỗ", "bớt vi khuẩn"]),
          P("ít acid được tạo ra", "less acid is produced", ["less acid", "no acid", "fewer acid", "ít acid", "không có acid", "bớt acid"])] },
      { id: "a2", marks: 1, ask: T("(a)(ii) Kem đánh răng có tính kiềm cũng giúp bớt sâu răng. Vì sao?", "(a)(ii) An alkaline toothpaste also reduces tooth decay. Give the reason."),
        think: [T("Thứ trực tiếp làm hỏng răng là gì (ô cuối tờ rơi)? Kiềm gặp chất đó thì xảy ra phản ứng gì — em đã học tên phản ứng này.", "What directly damages the teeth (the last box)? What reaction happens when an alkali meets that substance — you learnt its name."),
          T("Chỉ nói «kiềm phản ứng với acid» hay «diệt vi khuẩn» thì chưa đủ điểm. Kết quả của phản ứng làm pH trong miệng thế nào?", "Just 'it reacts with the acid' or 'it kills bacteria' does not score. What does the reaction do to the pH in the mouth?")],
        links: [L(8, "8.2", 8), L(8, "8.2", 0), X(5, "5.6")],
        answer: A("Kiềm trung hoà acid (do vi khuẩn tạo ra), làm pH trong miệng tăng lên, miệng bớt acid.",
          "The alkali neutralises the acid (made by the bacteria), raising the pH in the mouth so it is less acidic.",
          "Bài 8.2, ý 1: acid và kiềm trung hoà lẫn nhau tạo dung dịch trung tính; ý 9: kem đánh răng chứa kiềm để trung hoà acid do vi khuẩn trong miệng tạo ra. Mở rộng 5.6: pH nhỏ hơn 7 là acid, trung hoà thì pH tăng về 7.",
          "Lesson 8.2, idea 1: acids and alkalis neutralise each other to make a neutral solution; idea 9: toothpaste contains an alkali to neutralise the acid made by bacteria in the mouth. Going further 5.6: pH below 7 is acidic; neutralising raises it towards 7."),
        scheme: [P("trung hoà acid / làm pH trong miệng tăng (bớt acid)", "it neutralises the acid / raises the pH of the mouth (less acidic)", ["neutralis", "neutraliz", "neutral", "raises the ph", "less acid", "trung hoà", "trung hòa", "tăng ph", "bớt acid"])] },
      { id: "b", marks: 1, stim: [TXT("Một nhóm bạn nam muốn biết đánh răng làm sạch mảng bám tốt đến đâu. Mỗi ngày, trước khi đánh răng, các bạn nhai một viên thuốc nhuộm mảng bám thành màu đỏ.",
          "A group of boys want to find out how well brushing removes plaque. Every day, before brushing, they chew a tablet that stains plaque red.")],
        ask: T("(b) Giải thích vì sao các bạn nhìn răng cả trước và sau khi đánh răng.", "(b) Explain why the boys looked at their teeth before and after brushing."),
        think: [T("Muốn biết một việc làm thay đổi điều gì, em cần nhìn thứ đó ở mấy thời điểm?", "To find out what an action changes, at how many moments do you need to look at the thing?"),
          T("«Răng sạch đến đâu» là chưa đủ. Hãy nói rõ em so sánh cái gì (lượng màu đỏ) và để biết điều gì.", "'How clean the teeth are' is not enough. Say exactly what is compared (the amount of red) and what it tells you.")],
        links: [L(8, "8.3", 5), X(8, "8.3")],
        answer: A("Để so sánh lượng mảng bám (màu đỏ) trước và sau khi đánh răng, từ đó biết đánh răng lấy đi được bao nhiêu mảng bám (hiệu quả đến đâu).",
          "To compare the amount of plaque (red) before and after brushing, so they can see how much plaque the brushing removed (how effective it is).",
          "Bài 8.3, ý 6: khi lập kế hoạch phải nghĩ sẽ thấy gì, đo gì và ghi kết quả ra sao. Ở đây thứ đo là lượng mảng bám đỏ; chỉ có hai lần nhìn (trước và sau) mới cho thấy sự thay đổi do việc đánh răng.",
          "Lesson 8.3, idea 6: when planning, think what you will see, what you will measure and how you will record it. Here the measurement is the amount of red plaque; only two looks (before and after) show the change caused by brushing."),
        scheme: [P("so sánh lượng mảng bám trước và sau / xem đánh răng lấy đi bao nhiêu mảng bám", "to compare the plaque before and after / to see how much plaque is removed", ["compare", "how much plaque", "removed", "effect", "difference", "so sánh", "bao nhiêu", "lấy đi", "thay đổi"])] },
      { id: "c1", marks: 1, stim: [TXT("Các bạn dùng một tấm nhựa trong có kẻ ô đặt lên răng để đo diện tích mảng bám. Lưới A có ô to, lưới B có ô nhỏ.",
          "The boys put a clear plastic sheet with a grid on a tooth to measure the area of plaque. Grid A has big squares, grid B small ones."),
        SVG(Q1_GRIDS, "Cùng một chiếc răng (phần tô đậm là mảng bám) dưới lưới A và lưới B (vẽ lại theo đề).", "The same tooth (shaded part = plaque) under grid A and grid B (redrawn from the paper).")],
        ask: T("(c)(i) Vì sao lưới ô nhỏ đo diện tích mảng bám tốt hơn?", "(c)(i) Why is a grid with smaller squares better for measuring the area of plaque?"),
        think: [T("Với lưới A, có bao nhiêu ô bị mảng bám phủ kín hoàn toàn? Phần lớn ô bị phủ một phần — em phải đoán.", "On grid A, how many squares are completely covered? Most squares are only partly covered — you have to guess."),
          T("Ô càng nhỏ thì phần phải đoán càng ít. Kết quả khi đó gần giá trị thật hơn — từ khoa học cho điều này là gì? («Dễ nhìn hơn» chưa đủ.)", "The smaller the squares, the less you have to guess. The result is then closer to the true value — what is the science word? ('Easier to see' is not enough.)")],
        links: [L(8, "8.2", 2), X(5, "5.6")],
        answer: A("Ô nhỏ cho kết quả chính xác hơn (ước lượng tốt hơn): nhiều ô được phủ kín hoàn toàn hơn, ít phần lẻ phải đoán.",
          "Smaller squares give a more precise (more accurate) estimate: more squares are fully covered, so fewer fractions of squares have to be guessed.",
          "Bài 8.2, ý 3: dụng cụ chia vạch nhỏ (buret) dùng để đo «thật chính xác»; Mở rộng 5.6: máy đo pH đo chính xác hơn so màu — dụng cụ đo càng «mịn» thì kết quả càng chính xác. Lưới A chỉ có vài ô to, gần như ô nào cũng bị phủ một phần nên phải đoán nhiều; lưới B chia nhỏ nên phần phải đoán nhỏ hơn nhiều.",
          "Lesson 8.2, idea 3: equipment with small divisions (a burette) is used to measure 'very precisely'; Going further 5.6: a pH meter measures more precisely than matching colours — the finer the measuring tool, the more precise the result. Grid A has a few big squares, almost all partly covered, so there is a lot of guessing; grid B is finer, so the guessed part is much smaller."),
        scheme: [P("chính xác hơn / ước lượng tốt hơn (ít phần ô lẻ phải đoán)", "more precise / more accurate / a better estimate (fewer part-squares to guess)", ["precise", "accurate", "better estimate", "exactly", "fractions", "chính xác", "ước lượng tốt", "ít phải đoán"])] },
      { id: "c2", marks: 1, ask: T("(c)(ii) Mỗi ô của lưới B là 1 mm². Dùng lưới B, ước lượng diện tích răng bị mảng bám phủ (mm²).", "(c)(ii) Each square of grid B is 1 mm². Use grid B to estimate the area of the tooth covered by plaque (in mm²)."),
        fields: [num("mm²", 15, 2, "mm²")],
        think: [T("Đếm các ô bị phủ kín (hoặc gần kín) trước.", "First count the squares that are fully (or almost fully) covered."),
          T("Ô bị phủ quá nửa thì tính là 1, ô bị phủ chưa tới nửa thì bỏ. Cộng lại, mỗi ô là 1 mm².", "Count a square as 1 if more than half of it is covered; leave it out if less than half. Add up — each square is 1 mm².")],
        links: [X(8, "8.3")],
        answer: A("Khoảng 15 mm² (chấp nhận từ 13 đến 17 mm²).", "About 15 mm² (13 to 17 mm² accepted).",
          "Bài học không có cách đếm ô này — đây là kĩ năng đọc hình: khi phải đoán các ô bị phủ một phần thì kết quả chỉ là ước lượng, vì thế đáp án cho phép một khoảng. Trên lưới B, mảng bám phủ kín vài ô ở hàng thứ hai và phủ một phần nhiều ô ở các hàng dưới: đếm ô kín cộng các ô quá nửa (hoặc ghép các phần lẻ lại) được khoảng 13–15 ô × 1 mm² ≈ 15 mm².",
          "The lessons do not teach this counting — it is a figure-reading skill: when part-covered squares must be guessed the result is only an estimate, so the key allows a range. On grid B the plaque fully covers a few squares in the second row and part-covers many squares in the rows below: counting full squares plus those more than half covered (or adding the parts together) gives about 13–15 squares × 1 mm² ≈ 15 mm².") }
    ] },
    // ---------------- Q2 ----------------
    { id: "MICQ2", topic: T("pH của sữa và vi khuẩn trong sữa", "The pH of milk and the bacteria in it"),
      stim: [TXT("Jane để sữa trong hộp kín ở nhiệt độ phòng 5 ngày và dùng cảm biến pH nối máy ghi dữ liệu để ghi pH. Kết quả ở đồ thị 1. Jane dự đoán số vi khuẩn sống trong sữa thay đổi như đồ thị 2.",
          "Jane kept milk in a sealed container at room temperature for 5 days, recording its pH with a pH sensor and data logger. Her results are graph 1. She predicted the number of live bacteria in the milk would change as in graph 2."),
        SVG(Q2_PH, "Đồ thị 1: pH của sữa để ở nhiệt độ phòng trong 5 ngày.", "Graph 1: pH of milk kept at room temperature for 5 days."),
        SVG(Q2_BACT, "Đồ thị 2: dự đoán của Jane về số vi khuẩn sống (tăng rồi giảm, cao nhất khoảng ngày 2,5).", "Graph 2: Jane's prediction of the number of live bacteria (rising then falling, highest at about day 2.5).")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Nêu một lí do khiến số vi khuẩn sống bắt đầu giảm sau ngày thứ 3.", "(a)(i) Suggest one reason why the number of live bacteria would start to fall after day 3."),
        think: [T("Vi khuẩn trong sữa tạo ra chất gì làm pH giảm (đồ thị 1)? Chất đó càng ngày càng nhiều.", "What do the bacteria in the milk make that lowers the pH (graph 1)? There is more and more of it."),
          T("Môi trường quá như thế thì vi khuẩn còn sống tốt không? (Một lí do khác: thức ăn trong hộp kín cũng cạn dần.)", "Can the bacteria live well when the milk gets too much like that? (Another reason: the food in the sealed box runs low.)")],
        links: [X(7, "7.4"), L(5, "5.6", 7), X(5, "5.6")],
        answer: A("Sữa trở nên quá chua (pH quá thấp, quá nhiều acid) nên vi khuẩn bị chết; hoặc không còn đủ chất dinh dưỡng (đường) cho chúng.",
          "The milk becomes too acidic (the pH is too low) so the acid kills the bacteria; or there are not enough nutrients (sugar) left.",
          "Mở rộng 7.4: vi khuẩn lactic biến đường trong sữa thành acid làm pH giảm. Mở rộng 5.6: pH càng nhỏ hơn 7 càng chua. Đồ thị 1 cho thấy pH tụt từ 6,5 xuống khoảng 3: chính acid vi khuẩn tạo ra làm môi trường trở nên quá chua cho chúng.",
          "Going further 7.4: lactic bacteria turn the sugar in milk into acid, lowering the pH. Going further 5.6: the further below 7, the more acidic. Graph 1 shows the pH falling from 6.5 to about 3: the acid the bacteria make turns the milk too acidic for them."),
        scheme: [P("pH quá thấp / quá chua / acid giết vi khuẩn (hoặc: hết chất dinh dưỡng, đường)", "the pH is too low / too acidic / the acid kills them (or: not enough nutrients or sugar)", ["too acid", "acidic", "ph is too low", "low ph", "poison", "nutrient", "quá chua", "pH thấp", "acid giết", "dinh dưỡng", "hết đường"])] },
      { id: "a2", marks: 1, ask: T("(a)(ii) Bằng chứng nào trên đồ thị 1 cho thấy ngày thứ 5 trong sữa vẫn còn vi khuẩn sống?", "(a)(ii) What evidence in graph 1 suggests there were still some live bacteria in the milk on day 5?"),
        think: [T("pH thay đổi là do vi khuẩn sống đang tạo ra acid. Nếu tất cả vi khuẩn đã chết thì đường pH sẽ trông thế nào?", "The pH changes because living bacteria are making acid. If all the bacteria were dead, what would the pH line look like?"),
          T("Nhìn đoạn cuối, từ ngày 4 tới ngày 5: đường pH nằm ngang hay vẫn đi xuống?", "Look at the last part, from day 4 to day 5: is the pH line flat or still going down?")],
        links: [X(7, "7.4"), L(2, "2.2", 9)],
        answer: A("pH vẫn đang giảm vào ngày thứ 5 (sữa vẫn đang chua thêm), nghĩa là vẫn có vi khuẩn sống tạo ra acid.",
          "The pH was still falling on day 5 (the milk was still getting more acidic), so some bacteria were still alive making acid.",
          "Mở rộng 7.4: acid trong sữa do vi khuẩn sống tạo ra. Bài 2.2, ý 10: đọc đồ thị bằng cách mô tả đại lượng thay đổi thế nào. Từ ngày 4 đến 5 đường pH vẫn đi xuống — acid vẫn đang được tạo ra, nên vẫn còn vi khuẩn sống.",
          "Going further 7.4: the acid in milk is made by living bacteria. Lesson 2.2, idea 10: read a graph by describing how the quantity changes. From day 4 to 5 the pH line is still going down — acid is still being made, so some bacteria are alive."),
        scheme: [P("pH vẫn đang giảm ở ngày 5 / độ chua vẫn tăng", "the pH was still decreasing on day 5 / acidity still increasing", ["still decreas", "still falling", "going down", "still going", "acidity", "vẫn giảm", "vẫn đang giảm", "đi xuống", "chua thêm"])] },
      { id: "b1", marks: 2, stim: [TXT("Jane để sữa tươi trong hộp kín vào tủ lạnh và đo pH mỗi ngày trong 5 ngày. Em vẽ thêm một đường lên bản sao của đồ thị 1.",
          "Jane put fresh milk in a sealed container in the fridge and measured its pH every day for 5 days. You draw a line on a copy of graph 1.")],
        ask: T("(b)(i) Vẽ đường pH của sữa để trong tủ lạnh trong 5 ngày (lên bản sao đồ thị 1).", "(b)(i) Draw a line showing the pH of the refrigerated milk over five days (on a copy of graph 1)."),
        think: [T("Sữa tươi lúc đầu có cùng pH như sữa ở nhiệt độ phòng không? Đường của em bắt đầu ở đâu?", "Does the fresh milk start with the same pH as the milk at room temperature? Where does your line start?"),
          T("Lạnh làm vi khuẩn sinh sản nhanh hơn hay chậm hơn? Vậy acid được tạo ra nhiều hay ít — đường giảm dốc hơn hay thoải hơn đường cũ?", "Does cold make bacteria reproduce faster or slower? So is more or less acid made — does the line fall more steeply or more gently than the old one?")],
        links: [X(7, "7.3"), X(7, "7.4")],
        answer: A("Đường bắt đầu ở pH 6,5 (như cũ) rồi giảm từ từ, luôn nằm trên đường của sữa ở nhiệt độ phòng; sau 5 ngày giảm ít hơn 3,5 đơn vị pH (ví dụ chỉ còn khoảng 5,5–6).",
          "A line starting at pH 6.5 (the same start) and then falling slowly, staying above the room-temperature line; it falls by less than 3.5 over the 5 days (e.g. ending at about 5.5–6).",
          "Mở rộng 7.3: tủ lạnh chỉ làm vi sinh vật phát triển chậm lại chứ không giết chúng. Mở rộng 7.4: vi khuẩn tạo acid làm pH giảm. Vẫn có vi khuẩn nên pH vẫn giảm, nhưng chúng sinh sản chậm nên acid ít hơn — đường giảm thoải hơn.",
          "Going further 7.3: a fridge only slows microorganisms down; it does not kill them. Going further 7.4: bacteria make acid that lowers the pH. Bacteria are still there, so the pH still falls, but they reproduce slowly, so less acid is made — the line falls more gently."),
        scheme: [P("đường bắt đầu ở pH 6,5 rồi giảm", "the line starts at pH 6.5 and then falls", ["6.5", "6,5", "start", "same point", "falls", "decreas", "bắt đầu", "giảm"]),
          P("giảm chậm hơn: sau 5 ngày giảm ít hơn 3,5 (nằm trên đường cũ)", "falls more slowly: drops less than 3.5 in 5 days (stays above the old line)", ["slower", "slowly", "less", "above", "gentle", "chậm", "ít hơn", "phía trên", "thoải"])] },
      { id: "b2", marks: 1, ask: T("(b)(ii) Vẽ đường dự đoán số vi khuẩn sống trong sữa để tủ lạnh trong 5 ngày (lên bản sao đồ thị 2).", "(b)(ii) Draw a line predicting how the number of live bacteria in the refrigerated milk changes over five days (on a copy of graph 2)."),
        think: [T("Lúc bắt đầu, sữa trong tủ lạnh có ít hay nhiều vi khuẩn hơn sữa kia? Hai đường xuất phát cùng một điểm không?", "At the start, does the fridge milk have fewer or more bacteria than the other milk? Do the two lines start at the same point?"),
          T("Lạnh không giết vi khuẩn. Vậy số vi khuẩn tăng nhanh, tăng chậm hay đứng yên? Một đường nằm ngang là không đúng.", "Cold does not kill bacteria. So does their number rise fast, rise slowly or stay flat? A flat line is wrong.")],
        links: [X(7, "7.3"), L(7, "7.1", 5)],
        answer: A("Đường bắt đầu ở cùng điểm với đường cũ rồi tăng chậm hơn nhiều, nằm dưới đường cũ (ít nhất trong 2,5 ngày đầu).",
          "A line starting at the same point that rises much more slowly, staying below the old curve (at least for the first 2.5 days).",
          "Bài 7.1, ý 6: một tế bào vi khuẩn phân chia nhiều lần nên số lượng tăng. Mở rộng 7.3: lạnh làm chúng phát triển chậm lại chứ không giết. Vì vậy số vi khuẩn vẫn tăng, nhưng chậm — đường thấp hơn, thoải hơn.",
          "Lesson 7.1, idea 6: a bacterium divides many times, so the number grows. Going further 7.3: cold slows them down but does not kill them. So the number still rises, but slowly — a lower, gentler line."),
        scheme: [P("số vi khuẩn tăng chậm hơn, cùng điểm xuất phát, nằm dưới đường cũ (không phải đường nằm ngang)", "the number increases more slowly from the same start, below the old line (not a flat line)", ["slower", "slowly", "below", "lower", "same point", "chậm", "thấp hơn", "phía dưới", "tăng chậm"])] }
    ] },
    // ---------------- Q3 ----------------
    { id: "MICQ3", topic: T("Sara làm bột bánh mì với nấm men", "Sara makes bread dough with yeast"),
      stim: [TXT("Sara trộn bột mì, nước, đường và nấm men thành bột nhào. Bạn cho 50 cm³ bột vào ống đong, đặt ống đong vào bể nước ấm 30 °C, và đo thể tích bột sau 30 phút. Bạn làm lại với bể nước ở các nhiệt độ khác.",
          "Sara mixed flour, water, sugar and yeast to make bread dough. She put 50 cm³ of dough into a measuring cylinder, stood the cylinder in a water bath at 30 °C and measured the volume of the dough after 30 minutes. She repeated this with the water bath at other temperatures."),
        { type: "table", caption: T("Kết quả của Sara", "Sara's results"),
          head: [T("nhiệt độ bể nước (°C)", "temperature of water bath (°C)"), T("thể tích bột lúc đầu (cm³)", "volume of dough at the start (cm³)"), T("thể tích bột sau 30 phút (cm³)", "volume of dough after 30 minutes (cm³)")],
          rows: [[30, 50, 66], [45, 50, 73], [60, 50, 77], [75, 50, 71], [90, 50, 60]] }], items: [
      { id: "a", marks: 1, ask: T("(a) Dựa vào bảng, Sara đã khảo sát câu hỏi gì?", "(a) Use the table. What question did Sara investigate?"),
        think: [T("Cột nào Sara chủ động thay đổi? Cột nào bạn đo?", "Which column did Sara change on purpose? Which did she measure?"),
          T("Viết câu hỏi nối hai cột đó: «… ảnh hưởng thế nào tới …?» Đừng hỏi về «tốc độ» nở, vì bạn đo thể tích sau một thời gian cố định.", "Write a question linking those two: 'How does … affect …?' Do not ask about how fast it rises — she measured the volume after a fixed time.")],
        links: [X(8, "8.3"), L(8, "8.3", 1), X(7, "7.1")],
        answer: A("Nhiệt độ ảnh hưởng thế nào tới thể tích bột nở sau 30 phút? (hoặc: nhiệt độ nào làm bột nở nhiều nhất / nấm men hoạt động tốt nhất?)",
          "How does temperature affect how much the dough rises (its volume after 30 minutes)? (or: What is the best temperature for the dough to rise / for the yeast to work?)",
          "Mở rộng 8.3: biến độc lập là thứ em thay đổi, biến phụ thuộc là thứ em đo. Bài 8.3, ý 2: câu hỏi phải viết sao cho kiểm chứng được. Ở đây Sara thay đổi nhiệt độ bể nước và đo thể tích bột — câu hỏi nối hai biến đó.",
          "Going further 8.3: the independent variable is what you change, the dependent variable is what you measure. Lesson 8.3, idea 2: a question must be testable. Sara changed the water-bath temperature and measured the dough volume — the question links those two."),
        scheme: [P("ảnh hưởng của nhiệt độ tới thể tích (độ nở) của bột / nhiệt độ tốt nhất cho bột nở", "the effect of temperature on the volume (rising) of the dough / the best temperature for it to rise", ["temperature", "volume", "rise", "expand", "best temperature", "nhiệt độ", "thể tích", "nở"])] },
      { id: "b1", marks: 1, ask: T("(b)(i) Ở mọi nhiệt độ, Sara dùng bột từ cùng một mẻ trộn. Nêu thêm một cách khác bạn đã làm cho thí nghiệm công bằng.", "(b)(i) At each temperature Sara used dough from the same mixture. Give one other way she made her experiment fair."),
        think: [T("Đọc lại các bước và cột «lúc đầu» trong bảng: con số nào giống hệt nhau ở mọi lần?", "Re-read the steps and the 'at the start' column: which number is exactly the same every time?"),
          T("Còn một con số trong các bước được giữ nguyên ở mọi lần đo: Sara đợi bao lâu?", "Another number in the steps is kept the same every time: how long did Sara wait?")],
        links: [X(8, "8.3"), L(8, "8.3", 4)],
        answer: A("Bạn dùng cùng một thể tích bột lúc đầu (50 cm³); hoặc đo sau cùng một khoảng thời gian (30 phút).",
          "She used the same starting volume of dough (50 cm³); or she measured after the same length of time (30 minutes).",
          "Mở rộng 8.3: biến kiểm soát là những thứ giữ nguyên. Bài 8.3, ý 5: những thứ có thể thay đổi gọi là biến. Bảng cho thấy thể tích lúc đầu luôn là 50 cm³, và các bước cho thấy lần nào cũng đo sau 30 phút — đó là hai biến được giữ nguyên.",
          "Going further 8.3: control variables are the things kept the same. Lesson 8.3, idea 5: things that can change are called variables. The table shows the start volume is always 50 cm³, and the steps show she always measured after 30 minutes — two variables kept the same."),
        scheme: [P("cùng thể tích (lượng) bột lúc đầu, hoặc cùng thời gian 30 phút", "the same starting volume / amount of dough, or the same time (30 minutes)", ["same volume", "same amount", "50", "same time", "30 minutes", "cùng thể tích", "cùng lượng", "cùng thời gian", "30 phút"])] },
      { id: "b2", marks: 1, ask: T("(b)(ii) Vì sao dùng bột từ mẻ trộn khác sẽ làm thí nghiệm không công bằng?", "(b)(ii) Why would using dough from a different mixture make the experiment unfair?"),
        think: [T("Bột gồm bốn thứ trộn với nhau. Hai mẻ khác nhau có chắc chứa cùng lượng mỗi thứ không?", "The dough is four things mixed together. Would two different mixtures surely have the same amount of each?"),
          T("Thứ nào trong bột là sinh vật làm bột nở? Nếu lượng của nó khác đi thì bột nở khác vì nhiệt độ hay vì lí do khác?", "Which ingredient is the living thing that makes the dough rise? If its amount changed, would the dough rise differently because of temperature or for another reason?")],
        links: [X(8, "8.3"), X(7, "7.1"), L(7, "7.1", 4)],
        answer: A("Mẻ khác có thể chứa lượng nấm men (hoặc đường, bột, nước) khác, nên bột nở khác đi không phải chỉ vì nhiệt độ.",
          "A different mixture might contain a different amount of yeast (or sugar, flour or water), so the dough could rise differently for a reason other than temperature.",
          "Mở rộng 7.1: nấm men làm bánh mì nở. Mở rộng 8.3: phép thử công bằng chỉ thay đổi một biến. Nếu mẻ bột khác có lượng nấm men hay đường khác, thể tích thay đổi có thể do thành phần chứ không chỉ do nhiệt độ.",
          "Going further 7.1: yeast makes bread rise. Going further 8.3: a fair test changes only one variable. If another mixture had a different amount of yeast or sugar, the change in volume might come from the ingredients, not only from the temperature."),
        scheme: [P("mẻ khác có lượng nấm men / đường / bột / nước khác, nên nở khác", "a different mixture could have a different amount of yeast / sugar / flour / water, so it rises differently", ["different amount", "amount of yeast", "yeast", "sugar", "rise differently", "lượng nấm men", "nấm men", "đường", "khác lượng", "nở khác"])] },
      { id: "c", marks: 2, stim: [SVG(Q3_GRAPH, "Đồ thị của Sara: thể tích bột sau 30 phút theo nhiệt độ bể nước.", "Sara's graph: volume of dough after 30 minutes against water-bath temperature.")],
        ask: T("(c) Mô tả mối liên hệ giữa hai biến trên đồ thị, từ 30 °C đến 90 °C.", "(c) Describe the relationship between the variables on the graph from 30 °C to 90 °C."),
        think: [T("Đi dọc đường cong từ trái sang phải: lúc đầu thể tích tăng hay giảm? Tới nhiệt độ nào thì đổi chiều?", "Run along the curve from left to right: does the volume rise or fall at first? At which temperature does it change direction?"),
          T("Hai điểm = hai đoạn. Ghi rõ nhiệt độ ở đỉnh (có đơn vị) thay vì chỉ nói «tăng rồi giảm».", "Two marks = two parts. Give the temperature at the peak (with its unit) rather than just 'up then down'.")],
        links: [L(2, "2.2", 9), X(7, "7.3")],
        answer: A("Nhiệt độ tăng từ 30 °C đến 60 °C thì thể tích bột tăng (cao nhất 77 cm³ ở 60 °C); trên 60 °C, nhiệt độ càng cao thì bột nở càng ít (thể tích giảm, còn 60 cm³ ở 90 °C).",
          "As the temperature increases from 30 °C to 60 °C the volume of dough increases (to a maximum of 77 cm³ at 60 °C); above 60 °C the higher the temperature, the less it rises (the volume decreases to 60 cm³ at 90 °C).",
          "Bài 2.2, ý 10: mô tả đồ thị bằng cách nói đại lượng thay đổi thế nào và ở đâu. Mở rộng 7.3: vi sinh vật phát triển nhanh khi ấm; Mở rộng 7.3: quá nóng thì chúng bị hại, tới mức sôi thì bị giết. Đồ thị lên tới đỉnh ở 60 °C rồi đi xuống.",
          "Lesson 2.2, idea 10: describe a graph by saying how and where the quantity changes. Going further 7.3: microorganisms grow faster when warm; too hot harms them and boiling kills them. The graph rises to a peak at 60 °C, then falls."),
        scheme: [P("từ 30 °C đến 60 °C: nhiệt độ tăng thì thể tích tăng (lên tới 77 cm³)", "from 30 °C to 60 °C: as temperature rises the volume increases (up to 77 cm³)", ["increase", "rises", "up to 60", "60", "77", "tăng", "đến 60"]),
          P("trên 60 °C thể tích giảm (cao nhất ở 60 °C)", "above 60 °C the volume decreases (maximum at 60 °C)", ["decrease", "falls", "less", "after 60", "maximum", "peak", "giảm", "cao nhất", "sau 60"])] },
      { id: "d", marks: 1, stim: [TXT("Sara dự đoán: «Thể tích bột sẽ tăng là nhờ nấm men.»", "Sara predicted: 'The volume of the dough will increase because of the yeast.'")],
        ask: T("(d) Sara có thể làm gì để kiểm tra dự đoán của mình?", "(d) What could she do to test her prediction?"),
        think: [T("Muốn chắc một thứ gây ra sự thay đổi, em so với trường hợp nào?", "To be sure one thing causes a change, what case do you compare with?"),
          T("Hãy làm lại thí nghiệm nhưng thay đổi đúng một thứ có trong dự đoán. Thay đổi gì?", "Repeat the experiment but change exactly one thing named in the prediction. What?")],
        links: [X(8, "8.3"), L(7, "7.3", 11)],
        answer: A("Làm lại thí nghiệm với bột không có nấm men (hoặc thay đổi lượng nấm men) và so sánh thể tích bột.",
          "Repeat the experiment with no yeast in the mixture (or change the amount of yeast) and compare the volume of dough.",
          "Mở rộng 8.3: chỉ thay đổi một biến để biết nó có ảnh hưởng không. Bài 7.3, ý 12: tự lập kế hoạch thí nghiệm để kiểm tra giả thuyết. Bỏ nấm men ra (hoặc đổi lượng nấm men), giữ nguyên mọi thứ khác: nếu bột không nở thì nấm men là nguyên nhân.",
          "Going further 8.3: change only one variable to find out if it matters. Lesson 7.3, idea 12: plan an experiment to test a hypothesis. Leave the yeast out (or change its amount), keep everything else the same: if the dough does not rise, the yeast is the cause."),
        scheme: [P("làm lại không có nấm men / thay đổi lượng nấm men", "repeat without yeast / change the amount of yeast", ["without yeast", "no yeast", "amount of yeast", "more yeast", "không có nấm men", "bỏ nấm men", "lượng nấm men"])] }
    ] },
    // ---------------- Q4 ----------------
    { id: "MICQ4", topic: T("Vi khuẩn MRSA trong bệnh viện", "MRSA bacteria in hospital"),
      stim: [TXT("MRSA là loại vi khuẩn đã kháng (không bị diệt bởi) thuốc kháng sinh. Chúng gây nhiễm trùng nặng cho người đang ốm nằm viện, nhưng có thể sống trên da hoặc trong phổi người khoẻ mà không gây hại.",
        "MRSA bacteria have become resistant to antibiotics. They can cause serious infections in people who are ill in hospital, but can live on a healthy person's skin or in their lungs without causing harm.")], items: [
      { id: "b", marks: 2, ask: T("(b) Nêu hai cách MRSA lây từ người sang người, và với mỗi cách, một cách ngăn lây (em điền bảng hai dòng: cách lây — cách ngăn).", "(b) Give two ways MRSA can spread from person to person and, for each, a way to prevent it (a two-row table: method of spread — method of prevention)."),
        think: [T("Đề nói vi khuẩn sống ở hai nơi: trên da và trong phổi. Từ da, chúng sang người khác bằng cách nào? Từ phổi thì sao?", "The paper says the bacteria live in two places: on the skin and in the lungs. How do they get from skin to another person? And from the lungs?"),
          T("Mỗi cách ngăn phải chặn đúng cách lây của dòng đó, và hai dòng không dùng cùng một cách ngăn. «Rửa tay» chung chung chưa đủ — rửa khi nào?", "Each prevention must block the spread in its own row, and the two rows may not use the same one. Just 'washing hands' is not enough — when?")],
        links: [X(7, "7.1"), L(7, "7.4", 8)],
        answer: A("1. Lây qua tiếp xúc, chạm tay (từ da) → rửa tay hoặc xoa cồn sát khuẩn trước và sau khi chạm vào bệnh nhân / thay găng giữa các bệnh nhân. 2. Lây qua không khí khi ho, hắt hơi (từ phổi) → che miệng, mũi khi ho hoặc đeo khẩu trang.",
          "1. Touch / contact (from the skin) → wash hands or use alcohol rub before and after touching a patient / change gloves between patients. 2. Coughing or sneezing, through the air (from the lungs) → cover the mouth and nose or wear a mask.",
          "Mở rộng 7.1: vi sinh vật gây bệnh lây qua tiếp xúc và qua không khí khi ho, hắt hơi; rửa tay, xoa cồn, đeo khẩu trang, che miệng chặn đường lây. Da → lây qua chạm; phổi → lây qua hơi thở, ho. Mỗi cách ngăn chặn đúng con đường của dòng đó.",
          "Going further 7.1: disease-causing microorganisms spread by touch and through the air when people cough or sneeze; washing hands, alcohol rub, masks and covering the mouth block these routes. Skin → spread by touch; lungs → spread by breath and coughs. Each prevention blocks its own route."),
        scheme: [P("tiếp xúc / chạm → rửa tay, xoa cồn trước và sau khi chạm bệnh nhân (hoặc thay găng, hạn chế khách thăm)", "touch / contact → wash hands or use alcohol rub before and after touching a patient (or change gloves, limit visitors)", ["touch", "contact", "alcohol", "wash hands before", "change gloves", "chạm", "tiếp xúc", "cồn", "rửa tay trước", "thay găng"]),
          P("ho / hắt hơi / qua không khí → che miệng, mũi hoặc đeo khẩu trang", "coughing / sneezing / through the air → cover mouth and nose or wear a mask", ["cough", "sneez", "air", "breath", "mask", "cover", "ho", "hắt hơi", "không khí", "khẩu trang", "che miệng"])] },
      { id: "c", marks: 3, ask: T("(c) Người ta có thể tiêm vaccine phòng một số bệnh do vi khuẩn hay virus. Mô tả vaccine giúp người đó không mắc bệnh như thế nào.", "(c) People can be vaccinated against some diseases caused by bacteria or viruses. Describe how vaccination stops a person getting the disease."),
        think: [T("Trong vaccine có gì? Có phải vi sinh vật «khoẻ mạnh» đầy đủ không?", "What is in a vaccine? Is it the full, healthy microorganism?"),
          T("Loại tế bào nào trong máu phản ứng với vaccine, và chúng tạo ra chất gì?", "Which kind of cell in the blood responds to the vaccine, and what do they make?"),
          T("Lần sau vi sinh vật thật vào cơ thể thì chất đó làm gì với nó? (Chỉ viết «trở nên miễn dịch» thì không được điểm — đề đã nói.)", "Next time the real microorganism gets in, what does that substance do to it? (Just 'you become immune' does not score.)")],
        links: [X(7, "7.1"), X(4, "4.2")],
        answer: A("Vaccine chứa vi khuẩn/virus đã chết hoặc bị làm yếu. Bạch cầu phản ứng bằng cách tạo ra kháng thể. Về sau nếu vi sinh vật thật xâm nhập, kháng thể được tạo ra nhanh và tiêu diệt nó, nên người đó không bị bệnh.",
          "The vaccine contains a dead or weakened form of the bacterium or virus. White blood cells respond by making antibodies. Later, if the real microorganism gets in, antibodies are made quickly and destroy it, so the person does not get ill.",
          "Mở rộng 7.1: vaccine chứa vi sinh vật chết hoặc bị làm yếu; bạch cầu tạo kháng thể khớp với vi sinh vật đó; khi vi sinh vật thật vào, kháng thể tiêu diệt nó trước khi gây bệnh. Mở rộng 4.2: vaccine giúp cơ thể nhận ra virus trước khi bị nhiễm.",
          "Going further 7.1: a vaccine contains dead or weakened microorganisms; white blood cells make antibodies that fit that microorganism; when the real one gets in, antibodies destroy it before it causes disease. Going further 4.2: a vaccine helps the body recognise a virus before infection."),
        scheme: [P("vaccine chứa vi khuẩn/virus chết hoặc bị làm yếu (hoặc protein của chúng)", "the vaccine contains a dead or weakened bacterium or virus (or its protein)", ["dead", "weakened", "weak", "protein", "chết", "làm yếu", "bị làm yếu"]),
          P("tạo ra kháng thể (hoặc kháng độc tố)", "antibodies (or antitoxins) are produced", ["antibod", "antitoxin", "kháng thể", "kháng độc tố"]),
          P("do bạch cầu tạo ra", "made by white blood cells", ["white blood", "white cell", "bạch cầu"]),
          P("lần nhiễm sau, vi sinh vật bị tiêu diệt / bệnh bị ngăn chặn", "later infections are prevented / the microorganisms are destroyed", ["destroy", "kill", "prevent", "tiêu diệt", "giết", "ngăn"])] }
    ] },
    // ---------------- Q5 ----------------
    { id: "MICQ5", topic: T("Đo thân nhiệt khi bị ốm", "Measuring body temperature when ill"),
      stim: [SVG(Q5_THERMO, "Nhiệt kế đo thân nhiệt trên đề: thang chia có các số 35 đến 42 °C.", "The paper's body thermometer: a scale numbered 35 to 42 °C.")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Nhiệt độ thấp nhất mà nhiệt kế này đo được là bao nhiêu °C?", "(a)(i) What is the lowest temperature this thermometer can measure, in °C?"),
        fields: [num("°C", 35, 0, "°C")],
        think: [T("Chất lỏng chỉ có thể dừng ở chỗ có vạch chia. Nhìn số ở đầu thang gần bầu nhiệt kế nhất.", "The liquid can only be read where there are marks. Look at the number at the end of the scale nearest the bulb."),
          T("Đề hỏi đúng nhiệt kế «này», không phải nhiệt độ thấp nhất nói chung.", "The question asks about 'this' thermometer, not the lowest temperature in general.")],
        links: [L(2, "2.2", 6)],
        answer: A("35 °C (vạch đầu tiên của thang).", "35 °C (the first mark on the scale).",
          "Bài 2.2, ý 7: nhiệt kế đọc ở đỉnh cột chất lỏng trên thang chia. Thang của nhiệt kế này bắt đầu ở vạch 35, nên thấp hơn thế nó không đo được.",
          "Lesson 2.2, idea 7: a thermometer is read at the top of the liquid against the scale. This thermometer's scale starts at the 35 mark, so it cannot measure anything lower.") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Thân nhiệt bình thường của người là bao nhiêu?", "(a)(ii) What is the normal temperature of the human body?"),
        fields: [mc("", ["37 °C", "39 °C", "41 °C"], 0)],
        think: [T("Khi ốm sốt, thân nhiệt cao hơn bình thường. Vậy bình thường là số nhỏ nhất hay lớn nhất trong ba số?", "When you have a fever your temperature is higher than normal. So is normal the smallest or the largest of the three?"),
          T("Con số này có trong Mở rộng 7.3.", "The number is in Going further 7.3.")],
        links: [X(7, "7.3")],
        answer: A("37 °C.", "37 °C.",
          "Mở rộng 7.3: nhiệt độ bình thường của cơ thể người khoảng 37 °C. 39 °C và 41 °C là sốt.",
          "Going further 7.3: normal human body temperature is about 37 °C. 39 °C and 41 °C are fevers.") },
      { id: "a3", marks: 1, stim: [TXT("Y tá có thể đo nhiệt độ của một em bé bằng nhiệt kế thuỷ tinh ngậm trong miệng, hoặc bằng nhiệt kế dạng dải nhựa dán lên trán.",
          "A nurse can take a child's temperature with a glass thermometer held in the mouth, or with a plastic strip thermometer on the forehead.")],
        ask: T("(a)(iii) Nêu một lí do dùng nhiệt kế dải nhựa an toàn hơn nhiệt kế thuỷ tinh.", "(a)(iii) Give one reason why a plastic strip thermometer is safer than a glass one."),
        think: [T("Nhiệt kế thuỷ tinh được ngậm trong miệng. Chuyện gì có thể xảy ra nếu em bé cắn mạnh hoặc làm rơi nó?", "The glass thermometer goes in the mouth. What could happen if the child bites it or drops it?"),
          T("Một ý khác: dụng cụ đưa vào miệng người này rồi người khác có thể mang theo gì?", "Another idea: what could a tool put in one person's mouth after another carry with it?")],
        links: [X(5, "5.1"), X(7, "7.1")],
        answer: A("Thuỷ tinh có thể vỡ (gây đứt tay, miệng; em bé có thể cắn hay nuốt), chất lỏng bên trong (thuỷ ngân rất độc) có thể đổ ra; hoặc: dải nhựa không đưa vào miệng nên ít lây vi sinh vật hơn.",
          "Glass could break (cutting, or the child might bite or swallow it) and the liquid could spill (mercury is poisonous); or: the strip does not go in the mouth, so microorganisms are less likely to be passed on.",
          "Mở rộng 5.1: thuỷ ngân trong nhiệt kế kiểu cũ rất độc, vỡ thì không được chạm vào. Mở rộng 7.1: vi sinh vật lây qua đồ vật dùng chung. Dải nhựa không vỡ, không chứa chất lỏng độc và không phải ngậm.",
          "Going further 5.1: the mercury in old thermometers is very poisonous; if one breaks, do not touch it. Going further 7.1: microorganisms spread on shared objects. A plastic strip cannot shatter, holds no poisonous liquid and does not go in the mouth."),
        scheme: [P("thuỷ tinh dễ vỡ / chất lỏng (thuỷ ngân độc) đổ ra / có thể bị cắn, nuốt — hoặc ít lây vi sinh vật", "glass could break / mercury or liquid could spill (poisonous) / could be bitten or swallowed — or less chance of passing on microorganisms", ["break", "broke", "spill", "mercury", "poison", "bite", "swallow", "choke", "germs", "vỡ", "đổ ra", "thuỷ ngân", "thủy ngân", "độc", "cắn", "nuốt", "lây"])] },
      { id: "b", marks: 1, ask: T("(b) Virus là một kiểu tác nhân rất nhỏ có thể làm ta ốm. Kể tên một loại vi sinh vật khác có thể làm ta ốm.", "(b) Viruses are tiny things that can make us ill. Name one other type of microorganism that can make us ill."),
        fields: [txt("", "bacteria", MICROBES.filter(function (m) { return m !== "virus" && m !== "viruses"; }))],
        think: [T("Bài 7.1 liệt kê bốn loại vi sinh vật. Loại nào trong đó có thể gây bệnh?", "Lesson 7.1 lists four kinds of microorganism. Which of them can cause disease?"),
          T("Gọi tên một loại (nhóm sinh vật), không phải tên một bệnh, và đừng viết «mầm bệnh» chung chung.", "Name a type (a group of organisms), not a disease, and not just 'germs'.")],
        links: [L(7, "7.1", 1), X(7, "7.1"), L(7, "7.4", 8)],
        answer: A("Vi khuẩn (bacteria). (Cũng đúng: nấm — fungi, hoặc động vật nguyên sinh — protozoa.)", "Bacteria. (Also right: fungi, or protozoa.)",
          "Bài 7.1, ý 2: các loại vi sinh vật là vi khuẩn, nấm, động vật nguyên sinh và tảo. Mở rộng 7.1: vi khuẩn gây bệnh tả, thương hàn; Bài 7.4, ý 9: một động vật nguyên sinh gây bệnh sốt rét.",
          "Lesson 7.1, idea 2: the kinds of microorganism are bacteria, fungi, protozoa and algae. Going further 7.1: bacteria cause cholera and typhoid; lesson 7.4, idea 9: a protozoan causes malaria.") },
      { id: "c1", marks: 1, stim: [{ type: "table", caption: T("Hai chất lỏng dùng trong nhiệt kế thuỷ tinh", "Two liquids used in glass thermometers"),
          head: [T("chất lỏng", "liquid"), T("nhiệt độ sôi (°C)", "boiling point (°C)"), T("màu", "colour")],
          rows: [[T("rượu (alcohol)", "alcohol"), 78, T("không màu", "colourless")], [T("thuỷ ngân (mercury)", "mercury"), 357, T("xám bóng", "shiny grey")]] }],
        ask: T("(c)(i) Người ta thêm phẩm màu đỏ vào rượu không màu dùng trong nhiệt kế. Nêu một lí do.", "(c)(i) A red dye is added to the colourless alcohol used in thermometers. Suggest a reason."),
        think: [T("Đọc nhiệt kế là nhìn đỉnh cột chất lỏng. Một cột chất lỏng trong suốt trong ống thuỷ tinh trong suốt có dễ thấy không?", "Reading a thermometer means looking at the top of the liquid. Is a clear liquid inside a clear glass tube easy to see?")],
        links: [L(2, "2.2", 6)],
        answer: A("Để nhìn thấy cột rượu, đọc nhiệt kế dễ hơn — chất lỏng không màu rất khó thấy trong ống thuỷ tinh.", "So the alcohol can be seen and the thermometer is easier to read — a colourless liquid is hard to see in glass.",
          "Bài 2.2, ý 7: đọc nhiệt kế ở đỉnh cột chất lỏng, mắt ngang đỉnh cột. Muốn làm thế phải nhìn thấy cột chất lỏng; rượu không màu trong thuỷ tinh trong suốt gần như vô hình, nên người ta nhuộm đỏ.",
          "Lesson 2.2, idea 7: read a thermometer at the top of the liquid, eye level with it. For that the liquid must be visible; colourless alcohol in clear glass is almost invisible, so it is dyed red."),
        scheme: [P("để nhìn thấy chất lỏng / đọc nhiệt kế dễ hơn (không màu thì khó thấy)", "so the alcohol can be seen / easier to read (a colourless liquid is hard to see)", ["see", "visible", "read", "easier", "nhìn thấy", "thấy", "đọc", "dễ đọc"])] },
      { id: "c2", marks: 2, stimShows: true, ask: T("(c)(ii) Chọn từ trong danh sách «gas, liquid, solid» điền vào hai câu: (1) Khi rượu và thuỷ ngân sôi, chúng đều chuyển từ chất lỏng thành …; (2) Nhiệt kế thuỷ ngân đo được nhiệt độ lò nướng 150 °C vì ở 150 °C thuỷ ngân là ….",
          "(c)(ii) Choose words from 'gas, liquid, solid' to fill the gaps: (1) When alcohol and mercury boil they both change from a liquid to a …; (2) A mercury thermometer can measure an oven at 150 °C because at 150 °C mercury is a …."),
        fields: [mc("(1)", [T("chất khí (gas)", "gas"), T("chất lỏng (liquid)", "liquid"), T("chất rắn (solid)", "solid")], 0),
          mc("(2)", [T("chất khí (gas)", "gas"), T("chất lỏng (liquid)", "liquid"), T("chất rắn (solid)", "solid")], 1)],
        think: [T("Sôi là chuyển từ thể nào sang thể nào (bài 2.2)?", "Boiling changes a substance from which state to which (lesson 2.2)?"),
          T("So 150 °C với nhiệt độ sôi của thuỷ ngân trong bảng. Thấp hơn nhiệt độ sôi thì thuỷ ngân chưa sôi — nó vẫn ở thể nào để dâng lên trong ống?", "Compare 150 °C with mercury's boiling point in the table. Below its boiling point it has not boiled — which state is it still in, so it can rise up the tube?")],
        links: [L(2, "2.2", 2), L(2, "2.1", 2), L(2, "2.2", 6)],
        answer: A("(1) gas (chất khí); (2) liquid (chất lỏng).", "(1) gas; (2) liquid.",
          "Bài 2.2, ý 3: khi sôi, chất lỏng biến thành chất khí. Thuỷ ngân sôi ở 357 °C, cao hơn nhiều so với 150 °C, nên ở 150 °C nó vẫn là chất lỏng và nở ra dâng lên trong ống (bài 2.2, ý 7) — nhiệt kế vẫn dùng được.",
          "Lesson 2.2, idea 3: when a liquid boils it turns into a gas. Mercury boils at 357 °C, far above 150 °C, so at 150 °C it is still a liquid that expands up the tube (lesson 2.2, idea 7) — the thermometer still works.") }
    ] },
    // ---------------- Q6 ----------------
    { id: "MICQ6", topic: T("Bệnh tả và vaccine dạng miếng dán", "Cholera and a vaccine on a plaster"),
      stim: [TXT("Bệnh tả do vi khuẩn gây ra. Vi khuẩn tạo ra một chất độc làm ruột già không hút được nước từ thức ăn đi qua; người bệnh có thể mất hơn 1 lít nước mỗi giờ. Vaccine phòng tả chứa một lượng rất nhỏ chất độc của vi khuẩn tả, không chứa vi khuẩn; sau khi tiêm, người ta miễn dịch với bệnh tả.",
        "Cholera is a disease caused by bacteria that make a poison. The poison stops the large intestine absorbing water from the food passing through; people with cholera can lose more than a litre of water an hour. A cholera vaccine contains a tiny amount of the cholera poison, not the bacteria; after the injection people become immune to cholera.")], items: [
      { id: "b", marks: 2, ask: T("(b) Mô tả vaccine làm một người miễn dịch với bệnh tả như thế nào.", "(b) Describe how vaccination makes a person immune to cholera."),
        think: [T("Loại tế bào nào trong máu «nhận ra» lượng nhỏ chất độc trong vaccine?", "Which kind of cell in the blood 'notices' the tiny amount of poison in the vaccine?"),
          T("Chúng tạo ra chất gì? Lần sau chất độc thật (hay vi khuẩn) vào cơ thể thì chất đó làm gì?", "What do they make? Next time the real poison (or bacteria) gets in, what does that substance do?")],
        links: [X(7, "7.1"), X(4, "4.2")],
        answer: A("Bạch cầu phản ứng với chất độc trong vaccine và tạo ra kháng thể (kháng độc tố). Khi bị nhiễm tả thật, kháng thể được tạo ra nhanh và phá huỷ chất độc (hoặc vi khuẩn), nên người đó không bị bệnh.",
          "White blood cells respond to the poison in the vaccine and make antibodies (antitoxins). If the person later catches cholera, antibodies are made quickly and destroy the poison (or the bacteria), so they do not get ill.",
          "Mở rộng 7.1: vaccine có thể chứa một lượng rất nhỏ chất độc của vi sinh vật; bạch cầu tạo kháng thể khớp với nó; lần nhiễm sau kháng thể được tạo nhanh và tiêu diệt nó — người đó miễn dịch.",
          "Going further 7.1: a vaccine can contain a tiny amount of a microorganism's poison; white blood cells make antibodies that fit it; next time antibodies are made fast and destroy it — the person is immune."),
        scheme: [P("bạch cầu", "white blood cells", ["white blood", "white cell", "bạch cầu"]),
          P("tạo ra kháng thể / kháng độc tố", "produce antibodies / antitoxins", ["antibod", "antitoxin", "kháng thể", "kháng độc tố"]),
          P("lần sau phá huỷ chất độc (hoặc vi khuẩn), ngăn bệnh", "later destroy the poison (or bacteria), preventing the disease", ["destroy", "kill", "prevent", "phá huỷ", "phá hủy", "tiêu diệt", "ngăn"])] },
      { id: "c1", marks: 1, stim: [TXT("Một cách tiêm phòng mới: trộn một ít chất độc tả với các vaccine khác, bôi lên miếng dán và dán lên da một ngày. Chất độc tả làm da cho các chất đi qua, nên vaccine vào cơ thể; người đó miễn dịch với bệnh tả và cả các bệnh khác.",
          "A new way to vaccinate: mix a little cholera poison with other vaccines on a plaster left on the skin for a day. The poison lets substances pass through the skin, so the vaccines get in; the person becomes immune to cholera and to other diseases.")],
        ask: T("(c)(i) Vì sao chỉ nên dùng một lượng chất độc rất nhỏ?", "(c)(i) Why should only a tiny amount of the poison be used?"),
        think: [T("Đọc lại: chất độc này làm gì với ruột già? Nếu nhiều chất độc vào cơ thể thì sao?", "Re-read: what does this poison do to the large intestine? What if a lot of it got into the body?")],
        links: [X(7, "7.1"), L(7, "7.4", 8)],
        answer: A("Để người đó không bị bệnh tả (chất độc không làm ruột già ngừng hút nước; nhiều chất độc có thể gây chết người).",
          "So the person does not get cholera (the poison does not stop the large intestine absorbing water; a lot of it could kill).",
          "Đề cho biết chất độc tả làm ruột già không hút được nước. Mở rộng 7.1: vaccine chỉ chứa vi sinh vật bị làm yếu hoặc một lượng rất nhỏ chất độc — đủ để bạch cầu học cách tạo kháng thể, nhưng không đủ gây bệnh.",
          "The paper says the cholera poison stops the large intestine absorbing water. Going further 7.1: a vaccine holds only weakened microorganisms or a tiny amount of poison — enough for white blood cells to learn to make antibodies, not enough to cause the disease."),
        scheme: [P("để không bị bệnh tả / chất độc không làm ruột ngừng hút nước / không gây chết", "so the person does not get cholera / the intestine still absorbs water / it might kill", ["not get cholera", "get cholera", "ill", "die", "absorb", "intestine", "không bị tả", "bị bệnh", "chết", "ruột", "hút nước"])] },
      { id: "c2", marks: 1, ask: T("(c)(ii) Nêu một ưu điểm của cách tiêm phòng bằng miếng dán.", "(c)(ii) Suggest one advantage of vaccinating people in this way."),
        think: [T("So miếng dán với cách tiêm phòng thông thường: cách thông thường cần dụng cụ gì đâm qua da?", "Compare the plaster with the usual way: what tool normally goes through the skin?"),
          T("Nhiều em bé (và người lớn) sợ điều gì khi đi tiêm? (Lưu ý: «phòng được nhiều bệnh» không được tính.)", "What are many children (and adults) afraid of at a vaccination? (Note: 'protects against several diseases' does not count.)")],
        links: [X(4, "4.2"), X(7, "7.1")],
        answer: A("Không cần kim tiêm: không đau, người sợ kim tiêm cũng chấp nhận, và ít nguy cơ nhiễm trùng qua vết tiêm.",
          "No injection is needed: it does not hurt, people afraid of needles accept it, and there is less risk of infection.",
          "Mở rộng 4.2: vaccine thường được tiêm (chương trình Tiêm chủng mở rộng). Mở rộng 7.1: vi sinh vật vào cơ thể qua vết thương hở. Miếng dán không cần kim, không tạo vết đâm — không đau và ít nguy cơ nhiễm trùng.",
          "Going further 4.2: vaccines are usually injected (the national immunisation programme). Going further 7.1: microorganisms get in through open wounds. A plaster needs no needle and makes no wound — painless, with less risk of infection."),
        scheme: [P("không cần tiêm / không đau / người sợ kim / ít nguy cơ nhiễm trùng", "no injection / painless / for people afraid of needles / less risk of infection", ["no injection", "needle", "hurt", "pain", "infection", "không cần tiêm", "kim", "không đau", "nhiễm trùng"])] }
    ] },
    // ---------------- Q8 ----------------
    { id: "MICQ8", topic: T("Chương trình tiêm vaccine sởi", "A measles vaccination programme"),
      stim: [TXT("Năm 1967 một chương trình tiêm chủng toàn quốc phòng bệnh sởi bắt đầu: trẻ em được tiêm vaccine sởi để miễn dịch với bệnh. Đồ thị cho số người mắc sởi (trên 100 000 dân) từ 1950 đến 1980.",
          "In 1967 a national immunisation programme against measles began: children were injected with a measles vaccine to make them immune. The graph shows the number of people with measles (per 100 000 people) from 1950 to 1980."),
        SVG(Q8_MEASLES, "Số người mắc sởi trên 100 000 dân, 1950–1981; đường đứt nét: chương trình bắt đầu (1967).", "People with measles per 100 000, 1950–1981; dashed line: the programme started (1967).")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) «Miễn dịch» (immune) nghĩa là gì?", "(a)(i) What does 'immune' mean?"),
        think: [T("Đứa trẻ đã được tiêm thì khi gặp bệnh sởi sẽ ra sao?", "What happens to a vaccinated child who meets measles?"),
          T("Chỉ «chống lại được bệnh» thì chưa đủ — hãy nói người đó có mắc bệnh không.", "'Able to fight the disease' is not enough — say whether the person catches it.")],
        links: [X(7, "7.1")],
        answer: A("Không mắc bệnh được nữa / có sức đề kháng với bệnh (cơ thể đã có sẵn cách tiêu diệt mầm bệnh).", "Will not catch the disease / resistant to the disease (the body already has the defence ready).",
          "Mở rộng 7.1: người đã miễn dịch thì khi vi sinh vật vào, cơ thể tiêu diệt nó trước khi gây bệnh — người đó không mắc bệnh.",
          "Going further 7.1: when a microorganism gets into an immune person, the body destroys it before it causes disease — the person does not catch it."),
        scheme: [P("không mắc bệnh / có sức đề kháng với bệnh", "will not catch the disease / resistant to it", ["not catch", "won't catch", "will not get", "resistant", "không mắc", "không bị", "đề kháng"])] },
      { id: "a2", marks: 1, ask: T("(a)(ii) Hoàn thành câu: «Khi một người được tiêm vaccine, bạch cầu tạo ra …»", "(a)(ii) Complete the sentence: 'When a person is vaccinated, white blood cells produce …'"),
        fields: [txt("", "antibodies", ["antibody", "antitoxins", "antitoxin", "kháng thể", "kháng độc tố"])],
        think: [T("Đó là những phân tử khớp với đúng một loại vi sinh vật và giúp tiêu diệt nó.", "They are molecules that fit one exact kind of microorganism and help destroy it."),
          T("Từ này có trong Mở rộng 7.1, ngay sau «bạch cầu».", "The word is in Going further 7.1, right after 'white blood cells'.")],
        links: [X(7, "7.1")],
        answer: A("antibodies (kháng thể).", "antibodies.",
          "Mở rộng 7.1: bạch cầu phản ứng với vaccine bằng cách tạo ra kháng thể khớp với đúng vi sinh vật đó.",
          "Going further 7.1: white blood cells respond to a vaccine by making antibodies that fit that microorganism.") },
      { id: "a3", marks: 1, ask: T("(a)(iii) Trong vaccine có gì khiến bạch cầu phản ứng như vậy?", "(a)(iii) What is in a vaccine to make the white blood cells respond like this?"),
        think: [T("Vaccine phải «giống» vi sinh vật gây bệnh để bạch cầu học nhận ra nó — nhưng không được làm người ta ốm. Vậy vi sinh vật trong đó ở tình trạng nào?", "The vaccine must 'look like' the disease microorganism so the white cells learn it — but must not make people ill. So what state is the microorganism in?")],
        links: [X(7, "7.1")],
        answer: A("Virus (hay vi khuẩn) đã chết hoặc bị làm yếu.", "Dead or weakened virus (or bacteria / microorganism).",
          "Mở rộng 7.1: vaccine chứa vi sinh vật đã chết hoặc bị làm yếu (hoặc một phần của chúng) — đủ để bạch cầu học cách nhận ra, không đủ để gây bệnh. Sởi do virus gây ra.",
          "Going further 7.1: a vaccine contains dead or weakened microorganisms (or a part of them) — enough for white cells to learn, not enough to cause disease. Measles is caused by a virus."),
        scheme: [P("virus / vi khuẩn đã chết hoặc bị làm yếu", "dead or weakened virus / bacteria / microorganism", ["dead", "weak", "mild", "antigen", "chết", "yếu", "làm yếu"])] },
      { id: "c", marks: 1, ask: T("(c) Chương trình tiêm chủng đã thành công. Đồ thị cho thấy điều đó thế nào?", "(c) The programme worked well. How does the graph show this?"),
        think: [T("So phần đồ thị bên trái đường đứt nét với phần bên phải: số ca lên xuống thế nào ở mỗi phía?", "Compare the graph left of the dashed line with the right: how does the number of cases behave on each side?")],
        links: [L(2, "2.2", 9), X(7, "7.1")],
        answer: A("Sau năm 1967 số người mắc sởi giảm xuống và giữ ở mức thấp (không còn vọt lên cao như trước).", "After 1967 the number of people with measles went down and stayed down (no more big peaks).",
          "Bài 2.2, ý 10: mô tả đồ thị bằng cách nói đại lượng thay đổi thế nào. Trước 1967 số ca dao động mạnh, có năm gần 8; sau 1967 đường đi xuống và nằm thấp (chỉ một lần lên khoảng 3,3 năm 1970, sau đó dưới 2) — vì trẻ đã được tiêm và miễn dịch (Mở rộng 7.1).",
          "Lesson 2.2, idea 10: describe a graph by saying how the quantity changes. Before 1967 cases jump up and down, some years near 8; after 1967 the line falls and stays low (only one rise to about 3.3 in 1970, then below 2) — the vaccinated children are immune (Going further 7.1)."),
        scheme: [P("sau 1967 số ca giảm và giữ ở mức thấp", "after 1967 the number goes down and stays down", ["goes down", "went down", "stays down", "fewer", "decrease", "giảm", "ít hơn", "thấp"])] },
      { id: "d", marks: 1, ask: T("(d) Ngày càng nhiều trẻ không được tiêm chủng. Dự đoán số ca sởi sẽ thay đổi thế nào.", "(d) More and more children are not being immunised. Predict what will happen to the number of measles cases."),
        think: [T("Trẻ không được tiêm có miễn dịch với sởi không? Đồ thị cho thấy khi chưa có vaccine thì số ca ra sao?", "Are unvaccinated children immune to measles? What did the graph show before the vaccine?")],
        links: [X(7, "7.1"), X(4, "4.2")],
        answer: A("Số ca sởi sẽ tăng lên, có thể trở lại mức trước năm 1967.", "The number of cases will increase, perhaps back to the levels before 1967.",
          "Mở rộng 7.1: chỉ người được tiêm mới miễn dịch. Trẻ không được tiêm có thể mắc và lây bệnh cho nhau, nên số ca tăng — giống phần đồ thị trước 1967.",
          "Going further 7.1: only vaccinated people are immune. Unvaccinated children can catch measles and pass it on, so cases rise — like the graph before 1967."),
        scheme: [P("số ca tăng lên / trở lại mức trước 1967", "it will increase / return to the pre-1967 levels", ["increase", "rise", "go up", "more", "1967", "tăng", "nhiều hơn", "trước 1967"])] }
    ] },
    // ---------------- Q9 ----------------
    { id: "MICQ9", topic: T("Băng vết thương khi chơi bóng", "Dressing a cut at football"),
      stim: [TXT("Michael bị trầy, chảy máu ở đầu gối khi đá bóng. Một người sơ cứu lau sạch vết thương và băng lại. Băng giúp vết thương không bị bẩn hay nhiễm trùng.",
        "Michael cut his knee playing football. A first-aider cleaned the cut and put a bandage over it. A bandage helps stop a cut getting dirty or infected.")], items: [
      { id: "a", marks: 1, ask: T("(a) Kể tên một loại vi sinh vật có thể làm vết thương bị nhiễm trùng.", "(a) Name one type of microorganism that can infect a cut."),
        fields: [txt("", "bacteria", MICROBES)],
        think: [T("Nhớ lại các loại vi sinh vật ở bài 7.1 (và loại rất nhỏ ở bài 4.2). Chọn một loại có thể gây bệnh.", "Recall the kinds of microorganism in lesson 7.1 (and the very tiny one in lesson 4.2). Pick one that can cause disease."),
          T("Viết tên nhóm sinh vật; «mầm bệnh» hay «vi trùng» chung chung không được điểm.", "Write the name of a group; just 'germs' or 'microbes' does not score.")],
        links: [L(7, "7.1", 1), X(7, "7.1")],
        answer: A("Vi khuẩn (bacteria). (Cũng đúng: virus, nấm — fungi.)", "Bacteria. (Also right: viruses, fungi.)",
          "Bài 7.1, ý 2: các loại vi sinh vật gồm vi khuẩn, nấm, động vật nguyên sinh, tảo. Mở rộng 7.1: vi sinh vật gây bệnh vào cơ thể qua vết thương hở — vết thương có thể bị nhiễm vi khuẩn, virus hoặc nấm.",
          "Lesson 7.1, idea 2: the kinds of microorganism are bacteria, fungi, protozoa and algae. Going further 7.1: disease-causing microorganisms get in through open cuts — a cut can be infected by bacteria, viruses or fungi.") },
      { id: "b1", marks: 1, ask: T("(b)(i) Người sơ cứu đeo găng cao su khi lau vết thương. Nêu một lí do việc này quan trọng cho sức khoẻ của chính người sơ cứu.", "(b)(i) The first-aider wore rubber gloves while cleaning the knee. Give one reason this matters for the first-aider's own health."),
        think: [T("Máu và vết thương của Michael có thể mang thứ gì? Nó có thể đi từ ai sang ai?", "What might Michael's blood and cut carry? From whom to whom could it travel?")],
        links: [X(7, "7.1")],
        answer: A("Để vi sinh vật (vi khuẩn, virus) từ máu/vết thương của Michael không truyền sang người sơ cứu; găng cũng giữ máu không dính vào tay.",
          "To stop microorganisms (bacteria, viruses) passing from Michael's blood or cut to the first-aider; the gloves also keep blood off their hands.",
          "Mở rộng 7.1: vi sinh vật gây bệnh lây qua tiếp xúc; đeo găng tay chặn đường lây đó. Găng ngăn vi sinh vật trong máu Michael đi sang tay người sơ cứu.",
          "Going further 7.1: disease-causing microorganisms spread by contact; wearing gloves blocks that route. The gloves stop microorganisms in Michael's blood reaching the first-aider's hands."),
        scheme: [P("ngăn vi sinh vật (hoặc máu) từ Michael sang người sơ cứu", "stops microorganisms (or blood) passing from Michael to the first-aider", ["from michael", "michael's blood", "blood", "infection", "germs", "microb", "máu", "từ michael", "lây", "nhiễm"])] },
      { id: "b2", marks: 1, ask: T("(b)(ii) Nêu một lí do việc đeo găng quan trọng cho sức khoẻ của Michael.", "(b)(ii) Give one reason the gloves matter for Michael's health."),
        think: [T("Lần này đi theo chiều ngược lại: tay người sơ cứu có thể mang gì tới vết thương hở?", "Now go the other way: what could the first-aider's hands carry into the open cut?")],
        links: [X(7, "7.1")],
        answer: A("Để vi sinh vật trên tay người sơ cứu không vào vết thương của Michael (găng sạch, vô trùng hơn tay).",
          "To stop microorganisms on the first-aider's hands getting into Michael's cut (gloves are sterile / cleaner than hands).",
          "Mở rộng 7.1: vi sinh vật vào cơ thể qua vết thương hở; đeo găng chặn đường lây. Bài 7.1, ý 7: vật vô trùng không mang vi sinh vật. Găng sạch giữ vi sinh vật trên tay người sơ cứu khỏi vết thương.",
          "Going further 7.1: microorganisms get in through open cuts; gloves block the route. Lesson 7.1, idea 7: sterile things carry no microorganisms. Clean gloves keep the first-aider's microorganisms out of the cut."),
        scheme: [P("ngăn vi sinh vật từ tay người sơ cứu vào vết thương / găng vô trùng, sạch hơn tay", "stops microorganisms on the first-aider's hands reaching the cut / gloves are sterile, cleaner than hands", ["hands", "into the cut", "sterile", "cleaner", "infect", "germs", "tay", "vào vết thương", "vô trùng", "sạch"])] }
    ] },
    // ---------------- Q10 ----------------
    { id: "MICQ10", topic: T("Vaccine giúp chống virus", "How vaccines help against viruses"),
      stim: [TXT("Virus có cấu tạo rất đơn giản và không có nhân. Chúng chỉ sinh sản được bên trong tế bào sống. Khác vi khuẩn, virus không bị thuốc kháng sinh tác động.",
          "Viruses have a very simple structure and no nucleus. They only reproduce inside living cells. Unlike bacteria, viruses are not affected by antibiotics."),
        SVG(Q10_VIRUS, "Một virus: vỏ protein bao quanh vật chất di truyền (vẽ lại theo đề).", "A virus: a protein wall around genetic material (redrawn from the paper).")], items: [
      { id: "a", marks: 2, ask: T("(a) Mô tả vaccine giúp hàng rào bảo vệ tự nhiên của cơ thể chống lại virus như thế nào.", "(a) Describe how vaccines can help the body's natural defences against viruses."),
        think: [T("Trong vaccine phòng một virus có gì?", "What is in a vaccine against a virus?"),
          T("Cơ thể đáp lại bằng cách tạo ra chất gì, và chất đó làm gì khi virus thật vào?", "What does the body make in response, and what does that do when the real virus arrives?")],
        links: [X(7, "7.1"), X(4, "4.2")],
        answer: A("Vaccine chứa virus đã bị làm yếu (hoặc chết). Cơ thể tạo ra kháng thể; khi virus thật xâm nhập, kháng thể tiêu diệt nó.",
          "The vaccine contains weakened (or dead) viruses. The body makes antibodies; when the real virus gets in, the antibodies destroy it.",
          "Mở rộng 7.1: vaccine chứa vi sinh vật chết hoặc bị làm yếu; bạch cầu tạo kháng thể; về sau kháng thể tiêu diệt vi sinh vật thật. Mở rộng 4.2: vaccine giúp cơ thể nhận ra virus trước khi bị nhiễm.",
          "Going further 7.1: a vaccine contains dead or weakened microorganisms; white blood cells make antibodies; later the antibodies destroy the real one. Going further 4.2: a vaccine helps the body recognise a virus before infection."),
        scheme: [P("vaccine chứa virus bị làm yếu / đã chết", "vaccines contain weakened / dead viruses", ["weak", "dead", "yếu", "chết"]),
          P("cơ thể tạo ra kháng thể", "the body makes antibodies", ["antibod", "antitoxin", "kháng thể"]),
          P("kháng thể tiêu diệt virus khi bị nhiễm sau đó", "antibodies destroy the viruses in a later infection", ["destroy", "kill", "tiêu diệt", "giết"])] },
      { id: "b", marks: 1, ask: T("(b) Một số virus thay đổi vật chất di truyền rất thường xuyên; mỗi lần đổi, virus mới có các phân tử protein khác trên vỏ. Giải thích vì sao vaccine chống được virus cũ có thể không chống được virus mới.",
          "(b) Some viruses change their genetic material often; each change gives a virus with different protein molecules in its wall. Explain why a vaccine that worked against the old virus may not work against the new types."),
        think: [T("Kháng thể nhận ra virus bằng cách «khớp» với cái gì trên bề mặt virus?", "Antibodies recognise a virus by 'fitting' what on its surface?"),
          T("Nếu thứ đó đổi hình dạng thì kháng thể cũ còn khớp không?", "If that changes shape, do the old antibodies still fit?")],
        links: [X(7, "7.1"), L(4, "4.2", 3)],
        answer: A("Kháng thể do vaccine cũ tạo ra chỉ khớp với protein của virus cũ; virus mới có protein khác nên kháng thể cũ không nhận ra (không tiêu diệt) được nó.",
          "The antibodies made after the old vaccine only fit the old virus's proteins; the new virus has different proteins, so the old antibodies do not recognise (or destroy) it.",
          "Mở rộng 7.1: mỗi loại kháng thể chỉ nhận ra một loại vi sinh vật qua phân tử protein trên bề mặt, nên khi virus đổi vỏ protein, vaccine cũ có thể mất tác dụng. Bài 4.2, ý 4: vỏ ngoài virus làm bằng protein.",
          "Going further 7.1: each antibody recognises one kind of microorganism by the protein molecules on its surface, so when a virus changes its protein coat an old vaccine may stop working. Lesson 4.2, idea 4: a virus's outer coat is made of protein."),
        scheme: [P("kháng thể cũ không khớp / không nhận ra protein mới (sai kháng thể)", "the old antibodies do not fit / recognise the new proteins (wrong antibodies)", ["not recognise", "don't recognise", "wrong antibod", "only work", "fit", "different protein", "không nhận ra", "không khớp", "protein khác"])] }
    ] },
    // ---------------- Q11 ----------------
    { id: "MICQ11", topic: T("Kem trị mụn và vi khuẩn trên đĩa thạch", "Spot-lotion and bacteria on jelly"),
      stim: [TXT("Mụn có thể do vi khuẩn trên da. Một nhà nghiên cứu kiểm tra tác dụng của kem trị mụn lên vi khuẩn. Ông nuôi vi khuẩn trên mặt thạch trong đĩa Petri.",
        "Spots can be caused by bacteria in the skin. A researcher tested the effect of spot-lotion on bacteria. He grew bacteria on the surface of jelly in a Petri dish.")], items: [
      { id: "a", marks: 1, ask: T("(a) Ở nhiệt độ nào vi khuẩn sinh sản nhanh?", "(a) At what temperature would the bacteria reproduce quickly?"),
        fields: [mc("", ["100 °C", "4 °C", "37 °C", "−15 °C"], 2)],
        think: [T("Vi sinh vật phát triển nhanh khi lạnh hay khi ấm? Loại bỏ hai lựa chọn lạnh.", "Do microorganisms grow fast in the cold or in the warm? Rule out the two cold choices."),
          T("Còn lại hai số: một số là nhiệt độ nước sôi. Vi khuẩn gặp nước sôi thì sao?", "Two are left: one is the temperature of boiling water. What happens to bacteria in boiling water?")],
        links: [X(7, "7.3")],
        answer: A("37 °C.", "37 °C.",
          "Mở rộng 7.3: vi sinh vật phát triển nhanh khi ấm; nhiều vi khuẩn sinh sản nhanh nhất ở khoảng 37 °C (thân nhiệt), rất chậm ở 4 °C, gần như ngừng khi đông lạnh, và bị giết ở 100 °C.",
          "Going further 7.3: microorganisms grow fast when warm; many bacteria reproduce fastest at about 37 °C (body temperature), very slowly at 4 °C, almost not at all when frozen, and are killed at 100 °C.") },
      { id: "b", marks: 1, stim: [TXT("Ông đặt hai đĩa giấy nhỏ lên mặt thạch: một đĩa đã ngâm kem trị mụn, đĩa kia ngâm nước. Hình vẽ cho thấy đĩa Petri lúc đầu và sau hai ngày.",
          "He put two small paper discs on the jelly: one soaked in spot-lotion, the other soaked in water. The drawings show the dish at the start and two days later."),
        SVG(Q11_DISHES, "Đĩa Petri lúc đầu và sau hai ngày: quanh đĩa ngâm kem có một vùng trong.", "The Petri dish at the start and two days later: a clear area round the lotion disc.")],
        ask: T("(b) Điều gì đã xảy ra với vi khuẩn ở vùng trong quanh đĩa giấy ngâm kem trị mụn?", "(b) Suggest what happened to the bacteria in the clear area round the disc soaked in spot-lotion."),
        think: [T("Ở chỗ khác, mặt thạch bị vi khuẩn phủ đục. Vùng trong nghĩa là ở đó có hay không có vi khuẩn?", "Elsewhere the jelly is cloudy with bacteria. A clear area means there are — or are not — bacteria there?"),
          T("Vùng trong chỉ xuất hiện quanh đĩa ngâm kem, không có quanh đĩa ngâm nước. Kem đã làm gì?", "The clear area is only round the lotion disc, not round the water disc. What did the lotion do?")],
        links: [L(7, "7.1", 5), L(7, "7.1", 9), X(4, "4.2")],
        answer: A("Kem trị mụn đã giết (tiêu diệt) vi khuẩn ở vùng đó.", "The spot-lotion killed the bacteria there (they died).",
          "Bài 7.1, ý 6 và 10: vi khuẩn sinh sản tạo thành khuẩn lạc thấy được bằng mắt, phủ mặt thạch. Vùng trong là nơi không còn vi khuẩn; vì nó chỉ có quanh đĩa ngâm kem, chất trong kem đã giết vi khuẩn (giống cách thuốc kháng sinh diệt vi khuẩn — Mở rộng 4.2).",
          "Lesson 7.1, ideas 6 and 10: bacteria reproduce into colonies you can see, covering the jelly. The clear area has no bacteria; as it is only round the lotion disc, something in the lotion killed them (as antibiotics kill bacteria — Going further 4.2)."),
        scheme: [P("vi khuẩn bị kem giết / chết", "the lotion killed the bacteria / they died", ["killed", "died", "dead", "destroy", "bị giết", "chết", "tiêu diệt"])] },
      { id: "c", marks: 1, ask: T("(c) Mẫu đối chứng (control) trong thí nghiệm này là gì?", "(c) What was the control in this experiment?"),
        think: [T("Mẫu đối chứng giống hệt mẫu thử, chỉ thiếu đúng một thứ đang được kiểm tra. Ở đây thứ được kiểm tra là gì?", "A control is just like the test, but without the one thing being tested. What is being tested here?"),
          T("Trong hình, vật nào giống đĩa ngâm kem nhưng không có kem?", "In the drawing, which object is like the lotion disc but without any lotion?")],
        links: [X(8, "8.3"), L(7, "7.3", 11)],
        answer: A("Đĩa giấy ngâm nước.", "The paper disc soaked in water.",
          "Mở rộng 8.3: thí nghiệm công bằng chỉ thay đổi một biến. Đĩa ngâm nước giống hệt đĩa ngâm kem trừ việc không có kem: nếu quanh nó không có vùng trong, thì vùng trong kia là do kem, không phải do đĩa giấy hay do nước.",
          "Going further 8.3: a fair test changes only one variable. The water disc is just like the lotion disc except for the lotion: with no clear area round it, the clear area must be caused by the lotion, not by paper or water."),
        scheme: [P("đĩa giấy ngâm nước", "the paper disc soaked in water", ["water", "other disc", "nước", "đĩa kia", "đĩa ngâm nước"])] },
      { id: "d", marks: 2, ask: T("(d) Nêu hai biện pháp an toàn nhà nghiên cứu nên làm để không tiếp xúc với vi khuẩn.", "(d) Give two safety precautions the researcher should take to avoid contact with the bacteria."),
        distinct: true,
        think: [T("Nhớ lại các bước an toàn khi nuôi vi sinh vật trong đĩa Petri ở bài 7.1: nắp đĩa phải được làm gì?", "Recall the safety steps for growing microorganisms in a Petri dish (lesson 7.1): what is done to the lid?"),
          T("Ngoài cái đĩa, đôi tay và mặt của người làm thí nghiệm cần được bảo vệ thế nào? Đặt đĩa giấy bằng dụng cụ gì thay cho ngón tay?", "Besides the dish, how should the researcher's hands and face be protected? What tool places the discs instead of fingers?")],
        links: [L(7, "7.1", 8), L(7, "7.1", 6), X(7, "7.1")],
        answer: A("1. Đậy nắp đĩa và dán kín bằng băng dính (không mở ra). 2. Đeo găng tay (hoặc: đeo khẩu trang/kính; dùng kẹp gắp đĩa giấy).",
          "1. Keep the lid on the dish and tape it shut. 2. Wear gloves (or: wear a mask or goggles; use tweezers to place the discs).",
          "Bài 7.1, ý 9: sau khi cho vi sinh vật vào, đậy nắp và dán băng dính, lật úp đĩa; ý 7: dụng cụ phải vô trùng. Mở rộng 7.1: găng tay, khẩu trang chặn vi sinh vật lây qua tiếp xúc và không khí.",
          "Lesson 7.1, idea 9: after adding microorganisms, close the lid, tape it and turn the dish over; idea 7: equipment must be sterile. Going further 7.1: gloves and masks block microorganisms spreading by contact and through the air."),
        scheme: [P("đậy nắp / dán kín đĩa", "keep the lid on / seal (tape) the dish", ["lid", "seal", "tape", "nắp", "dán", "kín"]),
          P("đeo găng tay / khẩu trang / kính, hoặc dùng kẹp gắp", "wear gloves / a mask / goggles, or use tweezers", ["gloves", "mask", "goggles", "tweezers", "forceps", "găng", "khẩu trang", "kính", "kẹp"])] }
    ] },
    // ---------------- Q12 ----------------
    { id: "MICQ12", topic: T("Bánh kẹp gà, vi khuẩn và thuốc kháng sinh", "Chicken sandwiches, bacteria and antibiotics"),
      stim: [TXT("Một buổi tối Jenny và Leah ăn bánh kẹp gà đã để trong cặp cả ngày; thức ăn có vi khuẩn có hại. Hôm sau cả hai ốm nặng. Bác sĩ cho các bạn uống thuốc kháng sinh trong 8 ngày. Đồ thị cho thấy kháng sinh ảnh hưởng tới số vi khuẩn trong cơ thể.",
        "One evening Jenny and Leah ate chicken sandwiches that had been in their school bags all day; the food had harmful bacteria in it. The next day both girls were very ill. The doctor gave them antibiotics to take for 8 days. The graph shows how antibiotics affect the number of bacteria in the body."),
        SVG(Q12_GRAPH, "Số vi khuẩn có hại trong cơ thể theo thời gian (ngày): ăn bánh ở ngày 0, bắt đầu uống kháng sinh ở ngày 1.", "Number of harmful bacteria in the body against time (days): sandwich eaten on day 0, antibiotics started on day 1.")], items: [
      { id: "a", marks: 1, ask: T("(a) Dùng đồ thị giải thích vì sao tới hôm sau các bạn mới bị ốm.", "(a) Use the graph to explain why the girls did not become ill until the day after eating the sandwiches."),
        think: [T("Ngay lúc ăn (ngày 0), đường đồ thị ở cao hay thấp? Trong ngày đầu nó thay đổi thế nào?", "Just after eating (day 0), is the line high or low? How does it change during the first day?"),
          T("Vi khuẩn cần làm gì trong cơ thể trước khi đủ nhiều để gây ốm (bài 7.1, ý 6)?", "What must the bacteria do in the body before there are enough to make you ill (lesson 7.1, idea 6)?")],
        links: [L(7, "7.1", 5), X(7, "7.3")],
        answer: A("Lúc đầu trong thức ăn chưa có đủ vi khuẩn để gây ốm; vi khuẩn phải sinh sản (tăng số lượng) trong cơ thể, tới hôm sau mới đủ nhiều.",
          "At first there were not enough bacteria to make them ill; the bacteria had to multiply in the body, and only by the next day were there enough.",
          "Bài 7.1, ý 6: một tế bào vi khuẩn phân chia nhiều lần nên số lượng tăng rất nhanh. Mở rộng 7.3: ở 37 °C (thân nhiệt) chúng sinh sản nhanh nhất. Đồ thị bắt đầu thấp rồi vọt lên tới đỉnh vào khoảng ngày 1 — lúc các bạn bị ốm.",
          "Lesson 7.1, idea 6: a bacterium divides again and again, so numbers grow very fast. Going further 7.3: at 37 °C (body temperature) they reproduce fastest. The graph starts low and shoots up to its peak at about day 1 — when the girls fell ill."),
        scheme: [P("lúc đầu chưa đủ vi khuẩn / vi khuẩn phải sinh sản tăng lên tới hôm sau", "not enough bacteria at first / the bacteria multiplied by the next day", ["not enough", "multipl", "reproduc", "grow", "increase", "chưa đủ", "sinh sản", "tăng", "nhân lên"])] },
      { id: "b", marks: 1, ask: T("(b) Uống kháng sinh đủ 8 ngày, Jenny khỏi hẳn. Giải thích vì sao.", "(b) After taking the antibiotics for eight days Jenny was completely better. Explain why."),
        think: [T("Thuốc kháng sinh làm gì với vi khuẩn (Mở rộng 4.2)?", "What do antibiotics do to bacteria (Going further 4.2)?"),
          T("Nhìn đồ thị ở khoảng ngày 7–8: đường ở mức nào?", "Look at the graph around days 7–8: where is the line?")],
        links: [X(4, "4.2")],
        answer: A("Thuốc kháng sinh đã giết hết vi khuẩn có hại (đồ thị về 0 trước ngày 8).", "The antibiotics killed all the harmful bacteria (the graph reaches 0 before day 8).",
          "Mở rộng 4.2: thuốc kháng sinh diệt vi khuẩn. Đồ thị giảm dần sau khi bắt đầu uống thuốc và chạm 0 vào khoảng ngày 7: không còn vi khuẩn nào nên Jenny khỏi.",
          "Going further 4.2: antibiotics kill bacteria. The graph falls after the antibiotics start and reaches 0 at about day 7: no bacteria are left, so Jenny got better."),
        scheme: [P("kháng sinh giết hết vi khuẩn / không còn vi khuẩn", "the antibiotic killed all the bacteria / none were left", ["killed all", "all the bacteria", "no bacteria", "none left", "got rid", "giết hết", "hết vi khuẩn", "không còn"])] },
      { id: "c", marks: 2, stim: [TXT("Leah lẽ ra phải uống đủ 8 ngày, nhưng thấy đỡ nhiều sau 5 ngày nên ngừng thuốc. Hai ngày sau bạn lại ốm nặng.", "Leah should have taken the antibiotics for eight days. She felt much better after five days and stopped. Two days later she was very ill again.")],
        ask: T("(c) Dùng đồ thị giải thích vì sao Leah lại bị ốm.", "(c) Use the graph to explain why Leah became ill again."),
        think: [T("Ở ngày 5, đường đồ thị đã chạm 0 chưa? Điều đó cho biết gì về vi khuẩn trong cơ thể Leah?", "At day 5, has the line reached 0? What does that tell you about the bacteria in Leah's body?"),
          T("Không còn thuốc, số vi khuẩn còn lại sẽ làm gì (bài 7.1, ý 6)? Hai điểm = hai ý này.", "With no more medicine, what will the remaining bacteria do (lesson 7.1, idea 6)? Two marks = these two ideas.")],
        links: [X(4, "4.2"), L(7, "7.1", 5)],
        answer: A("Ở ngày 5 kháng sinh chưa giết hết vi khuẩn — đồ thị vẫn trên 0, còn vi khuẩn sống. Khi ngừng thuốc, số vi khuẩn còn lại sinh sản tăng lên trở lại, nên Leah lại ốm.",
          "At day 5 the antibiotics had not killed all the bacteria — the graph is still above 0, so some were still alive. When she stopped, the remaining bacteria multiplied again, so she became ill again.",
          "Mở rộng 4.2: kháng sinh diệt vi khuẩn — nhưng cần thời gian. Đồ thị cho thấy ở ngày 5 vẫn còn vi khuẩn. Bài 7.1, ý 6: vi khuẩn phân chia nhiều lần nên số lượng tăng nhanh trở lại khi không còn thuốc.",
          "Going further 4.2: antibiotics kill bacteria — but it takes time. The graph shows bacteria are still there at day 5. Lesson 7.1, idea 6: bacteria divide again and again, so their numbers rise quickly once the medicine stops."),
        scheme: [P("kháng sinh chưa giết hết vi khuẩn / vẫn còn vi khuẩn sống ở ngày 5", "the antibiotic had not killed all the bacteria / some were still alive at day 5", ["not killed all", "not all", "still alive", "still bacteria", "left", "above 0", "chưa giết hết", "vẫn còn", "còn sống"]),
          P("số vi khuẩn còn lại sinh sản, tăng trở lại", "the remaining bacteria multiplied / the population rose again", ["multipl", "reproduc", "grow again", "rose", "increase", "sinh sản", "tăng trở lại", "nhân lên"])] },
      { id: "d", marks: 1, stim: [TXT("Để thức ăn trong tủ lạnh ở 2 °C thì giữ được lâu hơn. Làm lạnh không giết vi khuẩn.", "Food keeps longer in a refrigerator at 2 °C. Refrigeration does not kill bacteria.")],
        ask: T("(d) Nhiệt độ thấp ảnh hưởng thế nào tới vi khuẩn?", "(d) What effect does the low temperature have on bacteria?"),
        think: [T("Đề đã nói lạnh không giết vi khuẩn. Vậy nó làm việc sinh sản của chúng nhanh lên hay chậm lại?", "The paper says cold does not kill them. So does it speed up or slow down their reproduction?"),
          T("Lưu ý: «đông cứng» hay «ngủ đông» không được tính; nói về sự sinh sản, lớn lên.", "Note: 'freezes them' or 'they are dormant' does not count; talk about reproducing or growing.")],
        links: [X(7, "7.3"), L(7, "7.3", 8)],
        answer: A("Nhiệt độ thấp làm vi khuẩn sinh sản (phát triển) chậm lại.", "The low temperature slows down their reproduction (growth).",
          "Mở rộng 7.3: tủ lạnh chỉ làm vi sinh vật phát triển chậm lại chứ không giết chúng; ở 4 °C vi khuẩn sinh sản rất chậm. Vì vậy thức ăn để lạnh lâu hỏng hơn.",
          "Going further 7.3: a fridge only slows microorganisms down; it does not kill them; at 4 °C bacteria reproduce very slowly. So chilled food keeps longer."),
        scheme: [P("làm vi khuẩn sinh sản / phát triển chậm lại (hoặc ngừng sinh sản)", "slows down (or stops) their reproduction / growth", ["slow", "stops them reproducing", "stops them growing", "multiply", "chậm", "ngừng sinh sản", "chậm lại"])] }
    ] }
  ] });
})();

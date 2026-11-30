// 📝 Cambridge Lower Secondary Progression Test 2026, Stage 7 Science, Paper 2 — questions 8–15 (26 marks).
// Questions 1–7 are in prog2026-p2a.js. No official mark scheme: the answers are written by us (EXAM_GUIDE.md).
// Each part is retold in our own words with thinking hints (never the answer) and links to the lesson idea
// (idea = 0-based index in section.learn) or its "Going further" box. Figures are redrawn by us.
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

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "prog2026"; });
  if (!ex) { ex = { id: "prog2026", book: "s7", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Progression Test 2026 — Khoa học lớp 7 (Cambridge)", "Progression Test 2026 — Stage 7 Science (Cambridge)");
  ex.note = T("Đề thật của Cambridge: Paper 2 (45 phút, 50 điểm). Chưa có đáp án chính thức: đáp án do chúng tôi soạn.", "Real Cambridge paper: Paper 2 (45 minutes, 50 marks). No official mark scheme yet: the answers are written by us.");

  const FISH = ["sheepshead", "common stingray", "spotted seatrout", "European eel", "Atlantic herring"];
  const LENGTHS = ["1.0 cm", "2.0 cm", "3.0 cm", "4.0 cm", "5.0 cm", "6.0 cm"];
  const CIRCLE = [T("khoanh tròn", "circle it"), T("không khoanh", "leave it")];
  const TESTS = [T("que đóm đang cháy → nổ «pốp» nhỏ (squeaky pop)", "lighted splint → squeaky pop"),
    T("que đóm còn tàn đỏ → que đóm bùng cháy lại", "glowing splint → relights the glowing splint"),
    T("sục khí qua nước vôi trong → kết tủa trắng", "bubble through limewater → white precipitate")];

  // ---- Redrawn paper material (line drawings, currentColor so they follow the theme) ----
  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size, bold) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 12.5) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + (bold ? " font-weight='bold'" : "") + ">" + s + "</text>";
  };
  const ln = function (x1, y1, x2, y2, more) { return "<line x1='" + x1 + "' y1='" + y1 + "' x2='" + x2 + "' y2='" + y2 + "'" + (more || "") + "/>"; };
  const r1 = function (v) { return Math.round(v * 10) / 10; };
  const arrow = function (x1, y1, x2, y2) {
    const a = Math.atan2(y2 - y1, x2 - x1);
    const w1 = [r1(x2 - 7 * Math.cos(a - 0.4)), r1(y2 - 7 * Math.sin(a - 0.4))], w2 = [r1(x2 - 7 * Math.cos(a + 0.4)), r1(y2 - 7 * Math.sin(a + 0.4))];
    return ln(x1, y1, x2, y2, " stroke-width='1.2'") + "<path d='M" + w1.join(",") + " L" + x2 + "," + y2 + " L" + w2.join(",") + "' fill='currentColor' stroke-width='1'/>";
  };
  const lead = function (x1, y1, x2, y2) { return ln(x1, y1, x2, y2, " stroke-width='0.9'"); };
  const SHADE = " fill='currentColor' fill-opacity='0.18'";

  // Q8: four identical 6 kg masses and their weights on planets W, X, Y and Z
  const Q8_MASSES = (function () {
    let s = SVG0(380, 120);
    [["W", 24], ["X", 54], ["Y", 60], ["Z", 75]].forEach(function (p, i) {
      const cx = 50 + i * 93;
      s += tx(cx, 15, "planet <tspan font-weight='bold'>" + p[0] + "</tspan>", "middle");
      s += "<path d='M" + (cx - 7) + ",36 A7,7 0 1 1 " + (cx + 7) + ",36'/>";
      s += "<path d='M" + (cx - 25) + ",36 H" + (cx + 25) + " L" + (cx + 36) + ",86 H" + (cx - 36) + " Z'" + SHADE + "/>";
      s += tx(cx, 66, "6 kg", "middle") + tx(cx, 108, p[1] + " N", "middle", 13, true);
    });
    return s + "</svg>";
  })();

  // Q9: the paper's key (all printed words copied)
  const Q9_KEY = (function () {
    const box = function (x, y, w, lines) {
      let s = "<rect x='" + x + "' y='" + y + "' width='" + w + "' height='" + (lines.length * 15 + 8) + "' stroke-width='1.1'/>";
      lines.forEach(function (l, i) { s += tx(x + 5, y + 16 + i * 15, l, null, 13); });
      return s;
    };
    const lab = function (x, y, s, anchor) { return tx(x, y, s, anchor, 12.5); };
    let s = SVG0(446, 316);
    s += box(6, 6, 146, ["Does it have stripes?"]);
    s += arrow(44, 29, 44, 64) + lab(38, 50, "yes", "end") + tx(48, 80, "sheepshead", "middle", 13, true);
    s += arrow(120, 29, 120, 64) + lab(126, 50, "no", "start");
    s += box(96, 66, 196, ["Does it have two eyes visible", "on the top of its head?"]);
    s += arrow(130, 104, 130, 140) + lab(124, 126, "yes", "end") + tx(130, 156, "common stingray", "middle", 13, true);
    s += arrow(256, 104, 256, 140) + lab(262, 126, "no", "start");
    s += box(206, 142, 212, ["Does it have two separate fins", "on the top of its body?"]);
    s += arrow(226, 180, 226, 216) + lab(220, 202, "yes", "end") + tx(226, 232, "spotted seatrout", "middle", 13, true);
    s += arrow(372, 180, 372, 216) + lab(378, 202, "no", "start");
    s += box(286, 218, 120, ["Is it very long", "and thin?"]);
    s += arrow(300, 256, 300, 290) + lab(294, 276, "yes", "end") + tx(290, 306, "European eel", "middle", 13, true);
    s += arrow(396, 256, 396, 290) + lab(402, 276, "no", "start") + tx(444, 306, "Atlantic herring", "end", 13, true);
    return s + "</svg>";
  })();

  // Q9: the five fish. A plain, one fin on its back; B deep body with dark vertical stripes and a spiny fin;
  // C long body with spots and two separate fins on its back; D a flat ray seen from above (eyes on top, long thin tail);
  // E very long and thin.
  const Q9_FISH = (function () {
    const body = function (x0, cy, L, H) {
      return "<path d='M" + x0 + "," + cy + " C" + r1(x0 + L * 0.22) + "," + r1(cy - H) + " " + r1(x0 + L * 0.66) + "," + r1(cy - H * 0.85) + " " + r1(x0 + L * 0.84) + "," + r1(cy - H * 0.16) +
        " L" + (x0 + L) + "," + r1(cy - H * 0.7) + " L" + r1(x0 + L * 0.95) + "," + cy + " L" + (x0 + L) + "," + r1(cy + H * 0.7) + " L" + r1(x0 + L * 0.84) + "," + r1(cy + H * 0.16) +
        " C" + r1(x0 + L * 0.66) + "," + r1(cy + H * 0.85) + " " + r1(x0 + L * 0.22) + "," + r1(cy + H) + " " + x0 + "," + cy + " Z'" + SHADE + "/>" +
        "<circle cx='" + r1(x0 + L * 0.09) + "' cy='" + r1(cy - H * 0.22) + "' r='2' fill='currentColor' stroke='none'/>" +
        "<path d='M" + r1(x0 + L * 0.2) + "," + r1(cy - H * 0.55) + " Q" + r1(x0 + L * 0.25) + "," + cy + " " + r1(x0 + L * 0.2) + "," + r1(cy + H * 0.55) + "' stroke-width='1'/>";
    };
    const fin = function (xa, xb, top, hgt) { return "<path d='M" + xa + "," + top + " L" + r1(xa + (xb - xa) * 0.3) + "," + (top - hgt) + " L" + xb + "," + (top + 2) + "'" + SHADE + " stroke-width='1.1'/>"; };
    let s = SVG0(420, 236);
    // A: herring
    s += body(14, 52, 116, 18) + fin(58, 76, 36, 13) + "<path d='M62,66 L70,76 L76,67' stroke-width='1'/>" + tx(72, 98, "A", "middle", 14, true);
    // B: sheepshead
    s += body(150, 52, 100, 26) + "<path d='M172,30 L176,18 L181,28 L186,16 L191,27 L196,16 L201,28 L206,18 L211,30' stroke-width='1.1'/>";
    [[176, 19], [190, 23], [204, 23], [218, 19], [230, 12]].forEach(function (p) { s += ln(p[0], 52 - p[1], p[0], 52 + p[1], " stroke-width='6' stroke-opacity='0.75'"); });
    s += tx(200, 98, "B", "middle", 14, true);
    // C: spotted seatrout
    s += body(282, 54, 128, 16) + fin(318, 338, 40, 11) + fin(348, 374, 40, 9);
    [[312, 52], [324, 47], [336, 55], [348, 49], [360, 56], [372, 51], [330, 61], [354, 63], [318, 60], [342, 44], [366, 45], [384, 54]].forEach(function (p) {
      s += "<circle cx='" + p[0] + "' cy='" + p[1] + "' r='1.6' fill='currentColor' stroke='none'/>";
    });
    s += tx(346, 98, "C", "middle", 14, true);
    // D: common stingray, seen from above
    s += "<path d='M24,166 L78,128 Q100,150 116,166 Q100,182 78,204 Z'" + SHADE + "/>";
    s += "<ellipse cx='50' cy='158' rx='4' ry='3'/><ellipse cx='50' cy='174' rx='4' ry='3'/>" + "<circle cx='50' cy='158' r='1.3' fill='currentColor' stroke='none'/><circle cx='50' cy='174' r='1.3' fill='currentColor' stroke='none'/>";
    s += "<path d='M116,166 Q156,160 166,184 Q170,204 146,212' stroke-width='1.3'/>" + tx(70, 226, "D", "middle", 14, true);
    // E: European eel
    s += "<path d='M196,166 Q204,158 230,159 Q320,156 404,162 Q414,165 404,168 Q320,176 230,174 Q204,175 196,166 Z'" + SHADE + "/>";
    s += "<path d='M254,159 Q330,151 404,161' stroke-width='1'/><path d='M282,174 Q340,180 404,168' stroke-width='1'/>";
    s += "<circle cx='206' cy='164' r='1.8' fill='currentColor' stroke='none'/>" + "<path d='M226,162 Q230,167 226,172' stroke-width='1'/>" + tx(300, 226, "E", "middle", 14, true);
    return s + "</svg>";
  })();

  // Q10: magnesium in acid in a stoppered conical flask; the gas goes through a tube into an upside-down measuring
  // cylinder full of water standing in a trough of water
  const Q10_APP = (function () {
    let s = SVG0(380, 180);
    s += "<path d='M118,128 L94,170 H170 L146,128' />" + "<path d='M100,160 L105,151 H159 L164,160 Z' fill='currentColor' fill-opacity='0.12' stroke='none'/>" + ln(105, 151, 159, 151, " stroke-width='1'");
    s += ln(118, 128, 118, 82) + ln(146, 128, 146, 82);
    s += "<rect x='114' y='68' width='36' height='16' rx='2' fill='currentColor' fill-opacity='0.3'/>";
    s += "<path d='M116,164 q5,-6 10,0 q5,6 10,0 q5,-6 10,0' stroke-width='1.6'/>";
    [[124, 156], [134, 150], [142, 155], [130, 144]].forEach(function (p) { s += "<circle cx='" + p[0] + "' cy='" + p[1] + "' r='1.6' stroke-width='0.8'/>"; });
    s += "<path d='M132,68 V18 H226 V164 H270 V142' stroke-width='3.2' stroke-opacity='0.35'/>" + "<path d='M132,68 V18 H226 V164 H270 V142' stroke-width='1'/>";
    s += "<path d='M206,124 V172 H334 V124' />" + ln(207, 136, 333, 136, " stroke-width='1'");
    s += "<path d='M260,150 V36 H280 V150' />" + ln(258, 150, 260, 150) + ln(280, 150, 282, 150);
    for (let y = 46; y <= 140; y += 8) s += ln(280, y, y % 16 === 14 ? 274 : 276, y, " stroke-width='0.8'");
    [[268, 60], [271, 76], [267, 92], [270, 108], [268, 124]].forEach(function (p) { s += "<circle cx='" + p[0] + "' cy='" + p[1] + "' r='1.5' stroke-width='0.8'/>"; });
    s += tx(4, 134, "magnesium", "start") + tx(4, 148, "ribbon", "start") + lead(46, 152, 114, 164);
    s += tx(300, 24, "measuring", "start") + tx(300, 38, "cylinder", "start") + lead(298, 34, 282, 50);
    s += tx(346, 146, "water", "start") + lead(344, 142, 320, 140);
    return s + "</svg>";
  })();

  // Q10(a): the paper's empty grid — 65 × 65 small squares, a heavier line every 10 from the bottom-left corner
  const Q10_GRID = (function () {
    const x0 = 64, y0 = 326, d = 4.4, n = 65;
    let s = SVG0(360, 362);
    for (let i = 0; i <= n; i++) {
      const w = i % 10 === 0 || i === n ? " stroke-width='0.9' stroke-opacity='0.85'" : " stroke-width='0.35' stroke-opacity='0.55'";
      s += ln(r1(x0 + i * d), r1(y0 - n * d), r1(x0 + i * d), y0, w) + ln(x0, r1(y0 - i * d), r1(x0 + n * d), r1(y0 - i * d), w);
    }
    s += tx(4, 168, "volume of", "start", 11.5) + tx(4, 182, "gas in cm³", "start", 11.5);
    s += tx(x0 + n * d / 2, 350, "length of magnesium in cm", "middle", 11.5);
    return s + "</svg>";
  })();

  // Q12: two tall tubes after the drop — in air the stone is near the bottom and the feather still high up;
  // in the vacuum the stone and the feather are level
  const Q12_TUBES = (function () {
    const tube = function (cx) {
      return "<ellipse cx='" + cx + "' cy='22' rx='40' ry='8'" + SHADE + "/>" + ln(cx - 40, 22, cx - 40, 30) + ln(cx + 40, 22, cx + 40, 30) + "<path d='M" + (cx - 40) + ",30 Q" + cx + ",42 " + (cx + 40) + ",30' />" +
        ln(cx - 29, 36, cx - 29, 196) + ln(cx + 29, 36, cx + 29, 196) +
        "<ellipse cx='" + cx + "' cy='200' rx='40' ry='8'" + SHADE + "/>" + "<path d='M" + (cx - 40) + ",200 V208 Q" + cx + ",220 " + (cx + 40) + ",208 V200' />";
    };
    const stone = function (x, y) { return "<path d='M" + (x - 9) + "," + y + " Q" + (x - 9) + "," + (y - 8) + " " + (x - 2) + "," + (y - 8) + " Q" + (x + 3) + "," + (y - 11) + " " + (x + 8) + "," + (y - 6) + " Q" + (x + 12) + "," + (y + 2) + " " + (x + 5) + "," + (y + 6) + " Q" + (x - 4) + "," + (y + 9) + " " + (x - 9) + "," + y + " Z' fill='currentColor' fill-opacity='0.35' stroke-width='1.1'/>"; };
    const feather = function (x, y) { return "<g transform='rotate(-35 " + x + " " + y + ")'><path d='M" + (x - 12) + "," + y + " Q" + x + "," + (y - 7) + " " + (x + 12) + "," + y + " Q" + x + "," + (y + 7) + " " + (x - 12) + "," + y + " Z' stroke-width='1.1'/>" + ln(x - 15, y, x + 12, y, " stroke-width='0.9'") + "</g>"; };
    let s = SVG0(300, 240);
    s += tube(90) + tube(220);
    s += feather(102, 66) + stone(82, 152);
    s += stone(208, 152) + feather(234, 150);
    s += tx(8, 126, "stone", "start") + lead(40, 128, 72, 148);
    s += tx(258, 112, "feather", "start") + lead(262, 116, 240, 144);
    s += tx(90, 234, "air", "middle", 13, true) + tx(220, 234, "vacuum", "middle", 13, true);
    return s + "</svg>";
  })();

  // Q13: Aiko's circuit — one cell at the top and a buzzer (a half circle) at the bottom
  const Q13_CIRCUIT = (function () {
    let s = SVG0(240, 140);
    s += ln(20, 20, 110, 20) + ln(110, 9, 110, 31) + ln(118, 14, 118, 26, " stroke-width='3.2'") + ln(118, 20, 220, 20);
    s += ln(220, 20, 220, 120) + ln(220, 120, 132, 120) + "<path d='M108,120 H132 M110,120 A10,10 0 0 0 130,120' stroke-width='1.5'/>" + ln(108, 120, 20, 120) + ln(20, 120, 20, 20);
    return s + "</svg>";
  })();

  ex.parts.push({ id: "p2b", order: 2, title: T("Paper 2 — câu 8–15", "Paper 2 — questions 8–15"), questions: [
    // ---------------- Q8 ----------------
    { id: "2Q8", topic: T("Trọng lượng của cùng một khối lượng trên bốn hành tinh", "The weight of the same mass on four planets"),
      stim: [TXT("Bốn quả nặng giống hệt nhau, mỗi quả có khối lượng 6 kg, được đặt trên bốn hành tinh khác nhau. Hình ghi trọng lượng của quả nặng trên mỗi hành tinh.", "Four identical masses of 6 kg each are on four different planets. The diagram shows the weight of the mass on each planet."),
        SVG(Q8_MASSES, "Quả nặng 6 kg nặng 24 N trên hành tinh W, 54 N trên X, 60 N trên Y và 75 N trên Z.", "The 6 kg mass weighs 24 N on planet W, 54 N on X, 60 N on Y and 75 N on Z.")], items: [
      { id: "a", marks: 1, ask: T("(a) Viết tên lực làm cho các vật có trọng lượng.", "(a) Write down the name of the force that gives objects weight."),
        think: [T("Lực này kéo quả táo rơi xuống đất và giữ em đứng trên mặt đất. Nó kéo mọi vật về phía tâm hành tinh.", "This force makes an apple fall and keeps you on the ground. It pulls everything towards the centre of the planet."),
          T("Bài 3.1, ý 4 định nghĩa trọng lượng bằng chính lực này.", "Lesson 3.1, idea 4 defines weight using exactly this force.")],
        links: [L(3, "3.1", 3), L(3, "3.1", 1)],
        answer: A("Lực hấp dẫn (gravity).", "Gravity (the gravitational force).",
          "Bài 3.1, ý 4: lực hấp dẫn tác dụng lên một vật gọi là trọng lượng, đo bằng niutơn (N). Vậy lực tạo ra trọng lượng là lực hấp dẫn.",
          "Lesson 3.1, idea 4: the force of gravity on an object is called its weight, measured in newtons (N). So the force that gives objects weight is gravity."),
        scheme: [P("lực hấp dẫn (gravity)", "gravity / gravitational force", ["gravity", "gravitational", "hấp dẫn"])] },
      { id: "b", marks: 2, ask: T("(b) HÀNH TINH nào có khối lượng lớn nhất? Chọn W, X, Y hoặc Z và giải thích.", "(b) Which PLANET has the greatest mass? Choose from W, X, Y or Z, and explain your answer."),
        think: [T("Bốn quả nặng có cùng khối lượng. Vậy vì sao trọng lượng của chúng khác nhau? Lực nào thay đổi từ hành tinh này sang hành tinh khác?", "The four masses are identical. So why are their weights different? Which force changes from planet to planet?"),
          T("Bài 3.1, ý 1: vật có khối lượng càng lớn thì gây lực hấp dẫn càng mạnh. Hành tinh nào kéo quả nặng mạnh nhất?", "Lesson 3.1, idea 1: the more mass an object has, the stronger the gravity it causes. Which planet pulls the mass hardest?")],
        links: [L(3, "3.1", 0), L(3, "3.1", 8), X(3, "3.1")],
        answer: A("Hành tinh Z. Cùng một khối lượng 6 kg nhưng trên Z trọng lượng lớn nhất (75 N), tức là lực hấp dẫn của Z mạnh nhất — hành tinh có khối lượng càng lớn thì lực hấp dẫn càng mạnh.",
          "Planet Z. The same 6 kg mass has the greatest weight on Z (75 N), so Z's gravity is the strongest — the more mass a planet has, the stronger its gravity.",
          "Bài 3.1, ý 1: vật có khối lượng lớn gây lực hấp dẫn mạnh; ý 9: cường độ hấp dẫn khác nhau giữa các hành tinh nên trọng lượng thay đổi, còn khối lượng không đổi. Mở rộng 3.1: khối lượng càng lớn, lực hút càng mạnh. Quả nặng nặng nhất trên Z (75 N) nên Z hút mạnh nhất → Z có khối lượng lớn nhất.",
          "Lesson 3.1, idea 1: objects with a large mass cause strong gravity; idea 9: gravity is different on different planets, so weight changes but mass does not. Going further 3.1: more mass means a stronger pull. The mass is heaviest on Z (75 N), so Z pulls hardest → Z has the greatest mass."),
        scheme: [P("chọn hành tinh Z", "planet Z", ["planet z", "hành tinh z", "is z", "là z"]),
          P("cùng khối lượng nhưng trọng lượng lớn nhất (75 N) → lực hấp dẫn mạnh nhất → khối lượng hành tinh lớn nhất", "same mass but the greatest weight (75 N) → strongest gravity → greatest mass",
            ["75", "greatest weight", "largest weight", "heaviest", "most weight", "strongest", "lớn nhất", "mạnh nhất", "nặng nhất"])] }
    ] },
    // ---------------- Q9 ----------------
    { id: "2Q9", topic: T("Dùng khóa phân loại để gọi tên năm loài cá", "Using a key to name five fish"),
      stim: [TXT("Rajiv dùng khóa phân loại dưới đây để nhận biết năm con cá A, B, C, D và E (hình không theo tỉ lệ).", "Rajiv uses this key to identify five fish, A, B, C, D and E (the drawings are not to scale)."),
        SVG(Q9_KEY, "Khóa phân loại trên đề (giữ nguyên chữ tiếng Anh).", "The key printed on the paper."),
        SVG(Q9_FISH, "Năm con cá Rajiv nhận biết: A, B, C, D, E (vẽ lại theo đề, không theo tỉ lệ).", "The five fish Rajiv identifies: A, B, C, D, E (redrawn from the paper, not to scale).")], items: [
      { id: "a", marks: 2, ask: T("Viết tên của mỗi con cá A, B, C, D và E.", "Write down the name of each of the five fish A, B, C, D and E."),
        fields: [mc("A", FISH, 4), mc("B", FISH, 0), mc("C", FISH, 2), mc("D", FISH, 1), mc("E", FISH, 3)],
        think: [T("Làm từng con một: bắt đầu ở ô trên cùng, trả lời có/không, đi theo mũi tên tới khi gặp một cái tên.", "One fish at a time: start at the top box, answer yes or no, and follow the arrow until you reach a name."),
          T("Nhìn kĩ lưng cá A và cá C: có HAI vây tách rời nhau, hay chỉ MỘT vây?", "Look closely at the backs of fish A and C: are there TWO separate fins, or only ONE?"),
          T("Con cá dẹt, nhìn từ trên xuống: hai mắt của nó nằm ở đâu?", "The flat fish seen from above: where are its two eyes?")],
        links: [L(4, "4.4", 4), L(4, "4.4", 1), L(4, "4.4", 7)],
        answer: A("A: Atlantic herring; B: sheepshead; C: spotted seatrout; D: common stingray; E: European eel. (Thường: đúng cả 5 được 2 điểm, đúng 3–4 được 1 điểm.)",
          "A: Atlantic herring; B: sheepshead; C: spotted seatrout; D: common stingray; E: European eel. (Usually: all 5 right = 2 marks, 3–4 right = 1 mark.)",
          "Bài 4.4, ý 5: chọn một sinh vật, bắt đầu từ câu trên cùng, trả lời có/không rồi đi theo đường nối. B có sọc → sheepshead. D không sọc, hai mắt ở trên đầu → common stingray. C không sọc, mắt ở hai bên, có hai vây lưng tách rời → spotted seatrout. E chỉ có một dải vây, rất dài và mảnh → European eel. A chỉ có một vây lưng, không dài mảnh → Atlantic herring.",
          "Lesson 4.4, idea 5: choose one organism, start at the top question, answer yes or no and follow the line. B has stripes → sheepshead. D has no stripes and both eyes on top of its head → common stingray. C has no stripes, eyes on the sides and two separate fins on its back → spotted seatrout. E has one long fin and is very long and thin → European eel. A has only one fin on its back and is not long and thin → Atlantic herring.") }
    ] },
    // ---------------- Q10 ----------------
    { id: "2Q10", topic: T("Magnesium và hydrochloric acid loãng: thể tích khí sinh ra", "Magnesium and dilute hydrochloric acid: the volume of gas made"),
      stim: [TXT("Blessy khảo sát phản ứng giữa magnesium và hydrochloric acid loãng dư (nhiều hơn mức cần). Lần đầu, cô cho 100 cm³ acid vào bình nón, thêm một dải magnesium dài 1,0 cm, đậy nút bình, rồi thu và đo khí sinh ra trong 10 phút. Sau đó cô làm lại thêm năm lần với các dải magnesium dài khác nhau.",
          "Blessy investigates the reaction between magnesium and excess dilute hydrochloric acid. In her first experiment she adds 100 cm³ of the acid to a conical flask, adds a 1.0 cm length of magnesium ribbon, seals the flask with a stopper, and collects and measures the gas made for 10 minutes. She then repeats it five more times with different lengths of magnesium."),
        SVG(Q10_APP, "Dụng cụ của Blessy: khí đi qua ống dẫn vào ống đong úp ngược đầy nước, đặt trong chậu nước.", "Blessy's apparatus: the gas goes through a tube into an upside-down measuring cylinder full of water, standing in a trough of water."),
        { type: "table", caption: T("Bảng kết quả của Blessy", "Blessy's results table"), head: [T("độ dài dải magnesium (cm)", "length of magnesium in cm"), T("thể tích khí (cm³)", "volume of gas in cm³")],
          rows: [["1.0", 50], ["2.0", 100], ["3.0", 150], ["4.0", 75], ["5.0", 250], ["6.0", 300]] }], items: [
      { id: "a", marks: 2, stim: [SVG(Q10_GRID, "Lưới trên đề: 65 × 65 ô nhỏ, đường đậm sau mỗi 10 ô; trục đứng là thể tích khí (cm³), trục ngang là độ dài dải magnesium (cm). Em tự chọn thang chia.", "The grid on the paper: 65 × 65 small squares, a heavier line every 10; volume of gas (cm³) up the side, length of magnesium (cm) along the bottom. You choose the scales.")],
        ask: T("(a) Vẽ các kết quả lên lưới. Dùng thang chia phù hợp cho mỗi trục.", "(a) Plot the results on the grid. Use an appropriate scale for each axis."),
        think: [T("Số lớn nhất trên mỗi trục là bao nhiêu? Chọn thang chia đều sao cho các điểm chiếm hơn nửa lưới (mỗi trục có 6 ô lớn và nửa ô).", "What is the biggest value on each axis? Choose an even scale so the points use more than half of the grid (each axis has 6 and a half large squares)."),
          T("Đánh số trên các đường đậm, rồi chấm mỗi điểm bằng một dấu × nhỏ, gọn.", "Number the heavy lines, then mark each point with a small, neat ×.")],
        links: [X(6, "6.2"), L(3, "3.1", 11)],
        answer: A("Trục ngang: 1 ô lớn (10 ô nhỏ) = 1 cm, từ 0 đến 6 cm. Trục đứng: 1 ô lớn = 50 cm³, từ 0 đến 300 cm³. Chấm 6 điểm: (1.0; 50), (2.0; 100), (3.0; 150), (4.0; 75), (5.0; 250), (6.0; 300).",
          "x-axis: 1 large square (10 small) = 1 cm, from 0 to 6 cm. y-axis: 1 large square = 50 cm³, from 0 to 300 cm³. Plot the 6 points: (1.0, 50), (2.0, 100), (3.0, 150), (4.0, 75), (5.0, 250), (6.0, 300).",
          "Mở rộng 6.2: đặt thứ em thay đổi (độ dài magnesium) trên trục ngang, thứ em đo (thể tích khí) trên trục đứng, chọn thang chia đều để các điểm chiếm hơn nửa lưới. Với 6.5 ô lớn mỗi chiều, 1 cm và 50 cm³ mỗi ô lớn cho đồ thị dùng gần hết lưới.",
          "Going further 6.2: put what you change (length of magnesium) on the horizontal axis and what you measure (volume of gas) on the vertical axis, with even scales so the points fill more than half the grid. With 6.5 large squares each way, 1 cm and 50 cm³ per large square use nearly all of it."),
        scheme: [P("thang chia đều, hợp lí, các điểm chiếm hơn nửa lưới (ví dụ 1 ô lớn = 1 cm và 1 ô lớn = 50 cm³)", "even, sensible scales with the points filling over half the grid (e.g. 1 large square = 1 cm and 50 cm³)", ["scale", "1 cm", "50", "thang"]),
          P("chấm đúng cả 6 điểm (lệch không quá nửa ô nhỏ)", "all 6 points plotted correctly (within half a small square)", ["plot", "point", "cross", "điểm", "chấm"])] },
      { id: "b", marks: 1, ask: T("(b) Một kết quả là bất thường. Đề yêu cầu khoanh tròn nó trên đồ thị — ở đây, chọn kết quả đó.", "(b) One result is anomalous. The paper asks you to circle it on the graph — here, choose that result."),
        fields: [mc(T("độ dài dải magnesium", "length of magnesium"), LENGTHS, 3)],
        think: [T("Các điểm khác nằm trên một đường thẳng. Điểm nào nằm lệch xa đường đó?", "The other points lie on a straight line. Which point is far from that line?"),
          T("Mỗi khi dải magnesium dài thêm 1 cm, thể tích khí tăng thêm bao nhiêu? Dòng nào không theo quy luật đó?", "Each time the ribbon is 1 cm longer, how much more gas is there? Which row breaks that pattern?")],
        links: [X(8, "8.3"), X(3, "3.3")],
        answer: A("Kết quả 4.0 cm → 75 cm³ (theo quy luật phải là khoảng 200 cm³).", "The result 4.0 cm → 75 cm³ (the pattern says it should be about 200 cm³).",
          "Mở rộng 8.3 và 3.3: kết quả khác hẳn các kết quả còn lại, không theo quy luật chung, là kết quả bất thường. Ở đây cứ thêm 1 cm thì thêm 50 cm³ khí; riêng 4.0 cm chỉ có 75 cm³ thay vì 200 cm³.",
          "Going further 8.3 and 3.3: a result that is very different from the rest and does not follow the pattern is anomalous. Here each extra 1 cm gives 50 cm³ more gas; only 4.0 cm gives 75 cm³ instead of 200 cm³.") },
      { id: "c", marks: 1, ask: T("(c) Vẽ một đường thẳng phù hợp nhất.", "(c) Draw a straight line of best fit."),
        think: [T("Dùng thước. Đường thẳng phải đi qua (hoặc rất gần) các điểm — trừ điểm nào?", "Use a ruler. The line must go through (or very close to) the points — except which one?"),
          T("Nếu không có magnesium thì có khí không? Vậy đường thẳng bắt đầu từ đâu?", "With no magnesium, is any gas made? So where does the line start?")],
        links: [X(6, "6.2"), X(8, "8.1")],
        answer: A("Một đường thẳng kẻ bằng thước, đi qua gốc toạ độ (0; 0) và qua các điểm 1.0, 2.0, 3.0, 5.0 và 6.0 cm, bỏ qua điểm bất thường 4.0 cm.",
          "One straight line drawn with a ruler, through the origin (0, 0) and through the points at 1.0, 2.0, 3.0, 5.0 and 6.0 cm, ignoring the anomalous point at 4.0 cm.",
          "Mở rộng 6.2: đường phù hợp nhất là một đường thẳng kẻ bằng thước, có số điểm ở hai bên gần bằng nhau, bỏ qua điểm bất thường. Mở rộng 8.1: khi acid dư, lượng khí tỉ lệ với lượng magnesium — không có magnesium thì không có khí, nên đường đi qua gốc toạ độ.",
          "Going further 6.2: a line of best fit is one ruled straight line with about as many points on each side, ignoring the anomalous point. Going further 8.1: with excess acid the gas is in proportion to the magnesium — no magnesium, no gas — so the line goes through the origin."),
        scheme: [P("một đường thẳng kẻ bằng thước qua các điểm (trừ điểm bất thường), qua gốc toạ độ", "a single ruled straight line through the points (not the anomalous one), through the origin",
          ["ruler", "straight", "through", "origin", "thước", "thẳng", "gốc"])] },
      { id: "d", marks: 1, ask: T("(d) Blessy làm lại thí nghiệm với một dải magnesium dài 2,5 cm. Dùng đồ thị để dự đoán thể tích khí sinh ra.", "(d) Blessy repeats the experiment with a 2.5 cm length of magnesium. Use the graph to predict the volume of gas made."),
        fields: [num(T("thể tích", "volume"), 125, 5, "cm³")],
        think: [T("Tìm 2,5 cm trên trục ngang, đi thẳng lên tới đường phù hợp nhất, rồi đi ngang sang trục đứng để đọc.", "Find 2.5 cm on the horizontal axis, go straight up to the line of best fit, then across to the vertical axis and read it."),
          T("Kiểm tra: 2,5 cm nằm giữa hai độ dài nào trong bảng? Thể tích phải nằm giữa hai thể tích tương ứng.", "Check: 2.5 cm lies between which two lengths in the table? The volume must lie between their two volumes.")],
        links: [X(6, "6.2"), X(8, "8.1")],
        answer: A("Khoảng 125 cm³ (đường thẳng cho 50 cm³ mỗi 1 cm, nên 2,5 × 50 = 125).", "About 125 cm³ (the line gives 50 cm³ for every 1 cm, so 2.5 × 50 = 125).",
          "Mở rộng 6.2: đọc giá trị trên đường thẳng chứ không trên một điểm đo. Mở rộng 8.1: thể tích khí tỉ lệ với độ dài magnesium. 2,5 cm nằm giữa 2.0 cm (100 cm³) và 3.0 cm (150 cm³), đúng giữa → 125 cm³.",
          "Going further 6.2: read values from the line, not from one measured point. Going further 8.1: the volume of gas is in proportion to the length of magnesium. 2.5 cm is halfway between 2.0 cm (100 cm³) and 3.0 cm (150 cm³) → 125 cm³.") },
      { id: "e", marks: 1, stim: [{ type: "table", caption: T("Ba lần đo với dải magnesium dài 8,0 cm", "Three runs with an 8.0 cm length of magnesium"),
          head: [T("độ dài dải magnesium (cm)", "length of magnesium in cm"), T("thể tích khí lần 1 (cm³)", "volume of gas, 1st (cm³)"), T("lần 2 (cm³)", "2nd (cm³)"), T("lần 3 (cm³)", "3rd (cm³)")],
          rows: [["8.0", 390, 410, 400]] }],
        ask: T("(e) Blessy làm ba lần với một dải magnesium dài 8,0 cm. Tính thể tích khí trung bình mà dải magnesium dài 8,0 cm tạo ra.", "(e) Blessy does the experiment three times with an 8.0 cm length of magnesium. Calculate the average volume of gas made by an 8.0 cm length."),
        fields: [num(T("thể tích", "volume"), 400, 0, "cm³")],
        think: [T("Cộng ba số đo lại, rồi chia cho số lần đo.", "Add the three readings, then divide by the number of readings."),
          T("Trước khi tính: có số đo nào bất thường cần bỏ ra không?", "Before you calculate: is any reading anomalous and should be left out?")],
        links: [L(8, "8.3", 9), X(8, "8.3")],
        answer: A("(390 + 410 + 400) ÷ 3 = 1200 ÷ 3 = 400 cm³.", "(390 + 410 + 400) ÷ 3 = 1200 ÷ 3 = 400 cm³.",
          "Bài 8.3, ý 10: làm lại ba lần để có ba kết quả và tính giá trị trung bình (mean). Ba số đo gần nhau, không có số bất thường, nên cộng cả ba rồi chia 3.",
          "Lesson 8.3, idea 10: repeat to get three results and work out the mean. The three readings are close, none is anomalous, so add all three and divide by 3.") }
    ] },
    // ---------------- Q11 ----------------
    { id: "2Q11", topic: T("Đếm các sinh vật trong một cái ao", "Counting the organisms in a pond"),
      stim: [TXT("Ao là một vùng nước nhỏ. Chuỗi thức ăn của ao: cây thủy sinh → cá nhỏ → cá lớn → chim lớn. Gabriella khảo sát số lượng mỗi loại sinh vật trong ao.",
          "A pond is a small area of water. A food chain for the pond: water plant → small fish → large fish → large bird. Gabriella investigates the number of each organism in the pond."),
        { type: "table", caption: T("Kết quả của Gabriella", "Gabriella's results"), head: [T("sinh vật", "organism"), T("số lượng", "number")],
          rows: [[T("cây thủy sinh", "water plant"), 80], [T("cá nhỏ", "small fish"), 54], [T("cá lớn", "large fish"), 34], [T("chim lớn", "large bird"), 2]] }], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Trong ao có bốn loại sinh vật. Tính TỔNG số sinh vật trong ao.", "(a)(i) There are four different types of organism in the pond. Calculate the TOTAL number of organisms in the pond."),
        fields: [num(T("tổng", "total"), 170, 0)],
        think: [T("Cộng cả bốn số trong cột «số lượng».", "Add all four numbers in the 'number' column."),
          T("Cộng lại một lần nữa theo thứ tự khác để kiểm tra.", "Add them again in a different order to check.")],
        links: [L(7, "7.2", 0), X(7, "7.2")],
        answer: A("80 + 54 + 34 + 2 = 170 sinh vật", "80 + 54 + 34 + 2 = 170 organisms",
          "Bài 7.2, ý 1: các sinh vật sống cùng nhau trong một môi trường (ở đây là cái ao). Tổng số sinh vật = cộng số lượng của cả bốn loại: 80 + 54 + 34 + 2 = 170.",
          "Lesson 7.2, idea 1: organisms live together in one environment (here, the pond). The total = add the numbers of all four types: 80 + 54 + 34 + 2 = 170.") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Tính phần trăm số sinh vật trong ao là cá lớn.", "(a)(ii) Calculate the percentage of organisms in the pond that are large fish."),
        fields: [num(T("phần trăm", "percentage"), 20, 0, "%")],
        think: [T("Phần trăm = (số cá lớn ÷ tổng số sinh vật) × 100.", "Percentage = (number of large fish ÷ total number of organisms) × 100."),
          T("Dùng tổng em vừa tính ở (a)(i).", "Use the total you worked out in (a)(i).")],
        links: [X(7, "7.2"), L(7, "7.2", 0)],
        answer: A("34 ÷ 170 × 100 = 20 %.", "34 ÷ 170 × 100 = 20 %.",
          "Phần trăm là «bao nhiêu phần trong 100 phần». Có 34 con cá lớn trong tổng 170 sinh vật (câu a(i)): 34 ÷ 170 = 0,2 → × 100 = 20 %. (Mở rộng 7.2 cũng dùng cách đếm rồi tính trung bình để ước tính số sinh vật.)",
          "A percentage is 'how many out of 100'. There are 34 large fish out of 170 organisms (part a(i)): 34 ÷ 170 = 0.2 → × 100 = 20 %. (Going further 7.2 also counts organisms and does calculations to estimate their numbers.)") },
      { id: "b", marks: 1, ask: T("(b) Nêu MỘT lí do vì sao khó đếm cá trong ao.", "(b) Suggest ONE reason why it is difficult to count the fish in the pond."),
        think: [T("Đếm cây thủy sinh thì dễ vì cây đứng yên. Cá thì khác thế nào?", "Water plants are easy to count because they stay still. How are fish different?"),
          T("Em có nhìn thấy được mọi chỗ trong ao không? Cá có thể ở đâu mà em không thấy?", "Can you see every part of the pond? Where could fish be that you cannot see?")],
        links: [L(7, "7.2", 0), X(7, "7.2")],
        answer: A("Cá luôn bơi qua lại nên có con bị đếm hai lần hoặc bị sót. (Cũng đúng: cá lẩn dưới cây thủy sinh hay bùn; nước đục hoặc sâu nên không nhìn thấy hết cá.)",
          "Fish keep swimming about, so some are counted twice or missed. (Also right: fish hide under plants or in mud; the water is murky or deep, so you cannot see them all.)",
          "Mở rộng 7.2: muốn biết số cây, người ta đếm trong các khung vuông đặt ở nhiều chỗ — cách này dùng được vì cây đứng yên. Cá thì bơi liên tục và có thể lẩn khuất dưới nước, nên khó đếm chính xác.",
          "Going further 7.2: to estimate plants, people count them inside squares (quadrats) put down in many places — that works because plants stay still. Fish keep moving and can hide under the water, so they are hard to count accurately."),
        scheme: [P("cá luôn di chuyển (đếm trùng / đếm sót) hoặc lẩn trốn / nước đục, sâu nên không thấy hết", "fish keep moving (counted twice / missed), or hide / the water is murky or deep so you cannot see them all",
          ["move", "moving", "swim", "hide", "hiding", "murky", "cloudy", "deep", "see", "bơi", "di chuyển", "trốn", "lẩn", "đục", "sâu", "nhìn"])] },
      { id: "c", marks: 1, ask: T("(c) Gabriella nghĩ số cá nhỏ cô ghi được là bất thường. Gợi ý MỘT cách để cô kiểm tra kết quả của mình.", "(c) Gabriella thinks the number of small fish she recorded is anomalous. Suggest ONE way Gabriella checks her results."),
        think: [T("Khi nghi một số đo sai, nhà khoa học thường làm gì với phép đo đó?", "When scientists think a measurement is wrong, what do they usually do with that measurement?"),
          T("Một người khác, hoặc một lần khác, có cho cùng kết quả không?", "Would someone else, or another time, give the same result?")],
        links: [X(3, "3.3"), X(8, "8.3")],
        answer: A("Đếm lại số cá nhỏ (lặp lại việc đếm, có thể vào hôm khác) rồi so sánh với kết quả cũ. (Cũng đúng: nhờ người khác đếm và so sánh.)",
          "Count the small fish again (repeat the count, perhaps on another day) and compare with the first result. (Also right: ask someone else to count them and compare.)",
          "Mở rộng 3.3: nếu một số liệu không theo quy luật chung (kết quả bất thường) thì nên đo lại trước khi kết luận. Mở rộng 8.3: kết quả bất thường nên được kiểm tra và làm lại.",
          "Going further 3.3: if a value does not fit the pattern (an anomalous result), measure it again before drawing a conclusion. Going further 8.3: an anomalous result should be checked and repeated."),
        scheme: [P("đếm lại / lặp lại việc đếm / nhờ người khác đếm rồi so sánh", "count again / repeat the count / ask someone else to count and compare",
          ["again", "repeat", "recount", "re-count", "someone else", "another", "compare", "lại", "lặp", "người khác", "so sánh"])] }
    ] },
    // ---------------- Q12 ----------------
    { id: "2Q12", topic: T("Thả hòn đá và chiếc lông chim trong không khí và trong chân không", "Dropping a stone and a feather in air and in a vacuum"),
      stim: [TXT("Hassan khảo sát tốc độ của các vật đang rơi. Cậu thả cùng lúc một hòn đá và một chiếc lông chim trong một ống chứa không khí. Rồi cậu hút hết không khí ra khỏi ống để tạo chân không, và lại thả cùng lúc hòn đá và lông chim trong chân không. Hình cho thấy vị trí của chúng sau khi thả.",
          "Hassan investigates the speed of falling objects. He drops a stone and a feather at the same time in a container of air. Then he removes all the air from the container to make a vacuum, and drops the stone and the feather at the same time in the vacuum. The diagram shows his observations after he drops them."),
        SVG(Q12_TUBES, "Trong không khí: hòn đá đã rơi gần tới đáy, lông chim vẫn ở trên cao. Trong chân không: hòn đá và lông chim ở cùng độ cao.", "In air: the stone is near the bottom, the feather is still high up. In the vacuum: the stone and the feather are at the same height.")], items: [
      { id: "a", marks: 2, ask: T("Giải thích các quan sát này.", "Explain these observations."),
        think: [T("Trong không khí, ngoài lực hấp dẫn còn lực nào tác dụng lên vật đang rơi? Lực đó lớn với vật nhẹ, bề mặt rộng hay vật nặng, gọn?", "In air, which force acts on a falling object besides gravity? Is it big for a light object with a large surface, or for a heavy, compact one?"),
          T("Trong chân không không có hạt nào của không khí. Vậy lực đó còn không? Khi chỉ còn lực hấp dẫn, hai vật rơi thế nào?", "In a vacuum there are no air particles. So is that force still there? When only gravity acts, how do the two objects fall?")],
        links: [L(3, "3.3", 5), L(3, "3.3", 6), X(3, "3.3")],
        answer: A("Trong không khí: lực cản không khí tác dụng lên lông chim rất lớn so với trọng lượng nhỏ của nó (bề mặt rộng, nhẹ), nên lông chim rơi chậm hơn hòn đá. Trong chân không: không có không khí nên không có lực cản không khí; chỉ có lực hấp dẫn, nên hòn đá và lông chim rơi nhanh như nhau và luôn ở cùng độ cao.",
          "In air: air resistance on the feather is large compared with its small weight (big surface, light), so the feather falls more slowly than the stone. In the vacuum: there is no air, so there is no air resistance; only gravity acts, so the stone and the feather fall at the same speed and stay level.",
          "Bài 3.3, ý 6: trên Trái Đất vật chuyển động bị lực cản không khí làm chậm lại; ý 7: khoảng không có hạt nào là chân không. Mở rộng 3.3: lông vũ rơi chậm vì lực cản không khí gần bằng trọng lượng của nó; trong chân không không có lực cản, chỉ còn lực hấp dẫn, nên mọi vật rơi như nhau.",
          "Lesson 3.3, idea 6: on Earth moving objects are slowed by air resistance; idea 7: a space with no particles is a vacuum. Going further 3.3: a feather falls slowly because the air resistance on it is almost as big as its weight; in a vacuum there is no air resistance, only gravity, so everything falls the same way."),
        scheme: [P("trong không khí: lực cản không khí lên lông chim lớn (so với trọng lượng) nên nó rơi chậm hơn hòn đá", "in air: air resistance on the feather is large (compared with its weight), so it falls more slowly than the stone",
            ["air resistance", "drag", "lực cản", "cản không khí"]),
          P("trong chân không: không có không khí → không có lực cản, chỉ có lực hấp dẫn → cả hai rơi nhanh như nhau", "in a vacuum: no air → no air resistance, only gravity → both fall at the same speed / land together",
            ["no air", "no air resistance", "same speed", "same time", "same rate", "together", "không có không khí", "không có lực cản", "cùng lúc", "như nhau", "cùng tốc độ"])] }
    ] },
    // ---------------- Q13 ----------------
    // (c) is a written part: the "circuit" card (and its lesson figure) names the particle, so it cannot be a typed answer.
    { id: "2Q13", topic: T("Mạch điện của Aiko", "Aiko's electrical circuit"),
      stim: [TXT("Aiko lắp một mạch điện. Hình là sơ đồ mạch điện của bạn ấy.", "Aiko makes an electrical circuit. The picture is her circuit diagram."),
        SVG(Q13_CIRCUIT, "Sơ đồ mạch điện của Aiko: một kí hiệu ở cạnh trên, một kí hiệu ở cạnh dưới.", "Aiko's circuit diagram: one symbol on the top side, one on the bottom side.")], items: [
      { id: "a", marks: 2, ask: T("(a) Khoanh tròn tên HAI linh kiện có trong mạch của Aiko (đề cho năm tên).", "(a) Circle the names of the TWO components in her circuit (the paper gives five names)."),
        fields: [mc(T("bộ pin (battery of cells)", "battery of cells"), CIRCLE, 1), mc(T("chuông điện (buzzer)", "buzzer"), CIRCLE, 0), mc(T("pin (cell)", "cell"), CIRCLE, 0),
          mc(T("bóng đèn (lamp)", "lamp"), CIRCLE, 1), mc(T("công tắc (switch)", "switch"), CIRCLE, 1)],
        think: [T("Kí hiệu ở cạnh trên có bao nhiêu cặp vạch dài – vạch ngắn? Một cặp và nhiều cặp có tên khác nhau.", "How many long-and-short line pairs does the symbol on the top side have? One pair and several pairs have different names."),
          T("Kí hiệu ở cạnh dưới không phải vòng tròn có dấu ×. So nó với các kí hiệu ở Mở rộng 9.2.", "The symbol on the bottom side is not a circle with a cross. Compare it with the symbols in Going further 9.2.")],
        links: [L(9, "9.2", 2), X(9, "9.2"), L(9, "9.1", 1)],
        answer: A("Khoanh «cell» (một pin) và «buzzer» (chuông điện). Mỗi tên đúng được 1 điểm.", "Circle 'cell' and 'buzzer'. One mark for each.",
          "Bài 9.1, ý 2: pin dự trữ năng lượng hoá học, bộ pin gồm hai hay nhiều pin ghép lại. Mở rộng 9.2: một pin vẽ bằng hai vạch (dài và ngắn), bộ pin là vài pin vẽ liền nhau; chuông điện có hình nửa vòng tròn. Cạnh trên chỉ có một cặp vạch → một pin; cạnh dưới là nửa vòng tròn → chuông điện. Không có đèn (vòng tròn có ×) và không có công tắc.",
          "Lesson 9.1, idea 2: a cell stores chemical energy; a battery is two or more cells joined. Going further 9.2: one cell is drawn as two lines (long and short), a battery as several cells side by side; a buzzer is a half circle. The top has only one pair of lines → a cell; the bottom is a half circle → a buzzer. There is no lamp (circle with a cross) and no switch.") },
      { id: "b", marks: 2, ask: T("(b) Aiko cần thêm một linh kiện để bật và tắt mạch. Vẽ lại sơ đồ mạch có linh kiện đó ở đúng vị trí, dùng đúng kí hiệu chuẩn của nó.", "(b) Aiko needs an extra component to turn the circuit on and off. Redraw the circuit to show where it goes, using the correct standard circuit symbol."),
        think: [T("Linh kiện nào làm dòng điện ngừng chạy rồi lại chạy (bài 9.2, ý 6)?", "Which component stops the current and lets it flow again (lesson 9.2, idea 6)?"),
          T("Nó phải nằm ngay trên vòng mạch duy nhất để mở được mạch. Vẽ dây thẳng, không để hở chỗ nào khác.", "It must sit on the one loop so it can break the circuit. Draw straight wires with no other gaps.")],
        links: [L(9, "9.2", 5), L(9, "9.2", 6), L(9, "9.2", 2)],
        answer: A("Vẽ lại mạch có pin, chuông điện và một CÔNG TẮC mắc nối tiếp trên cùng vòng mạch (đặt ở bất kì cạnh nào). Kí hiệu công tắc: hai chấm nối trên dây, một đoạn dây ngắn nghiêng nhấc lên từ chấm này về phía chấm kia.",
          "Redraw the circuit with the cell, the buzzer and a SWITCH in series in the same loop (on any side). Switch symbol: two contact dots on the wire, with a short line tilted up from one dot towards the other.",
          "Bài 9.2, ý 6: công tắc mở làm dòng điện ngừng chạy, công tắc đóng làm dòng điện chạy lại — đó là linh kiện để bật/tắt. Ý 3: mỗi linh kiện có kí hiệu chuẩn; ý 7: không để hở nét, không vẽ dây xuyên qua linh kiện. Công tắc phải nằm trên vòng mạch (nối tiếp) thì mới ngắt được dòng điện.",
          "Lesson 9.2, idea 6: an open switch stops the current, a closed switch lets it flow — it turns the circuit on and off. Idea 3: each component has a standard symbol; idea 7: no gaps in the lines and no wires through components. The switch must be in the loop (in series) to break the current."),
        scheme: [P("đúng kí hiệu công tắc", "the correct switch symbol", ["switch", "công tắc"]),
          P("công tắc mắc nối tiếp trên vòng mạch, mạch không có chỗ hở khác", "the switch is in series in the loop, with no other gaps", ["series", "in the loop", "same loop", "nối tiếp", "trên vòng"])] },
      { id: "c", marks: 1, ask: T("(c) Viết tên loại hạt chạy vòng quanh một mạch điện.", "(c) Write down the name of the particle that flows around an electrical circuit."),
        think: [T("Bài 9.1, ý 4 gọi tên loại hạt rất nhỏ này: nó mang điện tích âm, bị cực âm đẩy đi và chạy vòng quanh mạch kín.", "Lesson 9.1, idea 4 names this tiny particle: it has a negative charge, is pushed away by the negative terminal and flows around a complete circuit."),
          T("Nó nhỏ hơn rất nhiều so với hạt tạo nên mỗi chất (bài 2.5).", "It is far smaller than the particles every substance is made of (lesson 2.5).")],
        links: [L(9, "9.1", 3), L(9, "9.1", 7)],
        answer: A("Electron (các electron).", "Electrons (an electron).",
          "Bài 9.1, ý 4: cực âm của nguồn đẩy các electron chạy trong dây; ý 5: dòng chuyển động của electron trong mạch gọi là dòng điện; ý 8: electron chạy vòng quanh mạch từ cực − tới cực +.",
          "Lesson 9.1, idea 4: the negative terminal pushes electrons along the wire; idea 5: the flow of electrons around the circuit is the current; idea 8: electrons flow around the circuit from − to +."),
        scheme: [P("electron (các electron)", "electron(s)", ["electron", "điện tử", "êlectron"])] }
    ] },
    // ---------------- Q14 ----------------
    { id: "2Q14", topic: T("Phép thử nhận biết ba chất khí", "Tests for three gases"), items: [
      { id: "a", marks: 2, ask: T("Nối mỗi chất khí (carbon dioxide, hydrogen, oxygen) với phép thử và kết quả đúng của nó.", "Match each gas (carbon dioxide, hydrogen, oxygen) to the correct test and result for it."),
        fields: [mc("carbon dioxide", TESTS, 2), mc("hydrogen", TESTS, 0), mc("oxygen", TESTS, 1)],
        think: [T("Khí nào cháy được? Khí đó gặp que đóm đang cháy sẽ ra sao?", "Which gas burns? What happens when it meets a lighted splint?"),
          T("Khí nào giúp mọi thứ cháy mạnh hơn, đủ để làm một que đóm chỉ còn tàn đỏ bùng lên?", "Which gas helps things burn better — enough to make a splint that is only glowing burst into flame?"),
          T("Khí còn lại là khí ta thở ra; bài 8.4, ý 3 cho phép thử của nó.", "The last gas is the one we breathe out; lesson 8.4, idea 3 gives its test.")],
        links: [L(8, "8.1", 10), L(8, "8.4", 2), L(8, "8.4", 3), X(8, "8.4")],
        answer: A("carbon dioxide → sục qua nước vôi trong → kết tủa trắng (vẩn đục); hydrogen → que đóm đang cháy → nổ «pốp» nhỏ; oxygen → que đóm còn tàn đỏ → bùng cháy lại. (Thường: đúng cả 3 được 2 điểm, đúng 1 được 1 điểm.)",
          "carbon dioxide → bubble through limewater → white precipitate (cloudy); hydrogen → lighted splint → squeaky pop; oxygen → glowing splint → relights. (Usually: all 3 right = 2 marks, 1 right = 1 mark.)",
          "Bài 8.1, ý 11: hydrogen cháy với tiếng nổ «pốp» nhỏ khi gặp que đóm đang cháy. Bài 8.4, ý 3: carbon dioxide làm nước vôi trong vẩn đục — chất vẩn đục là kết tủa trắng calcium carbonate (Mở rộng 8.4); ý 4: oxygen làm que đóm còn tàn đỏ bùng cháy lại.",
          "Lesson 8.1, idea 11: hydrogen burns with a squeaky pop with a lighted splint. Lesson 8.4, idea 3: carbon dioxide turns limewater cloudy — the cloudiness is a white precipitate of calcium carbonate (Going further 8.4); idea 4: oxygen relights a glowing splint.") }
    ] },
    // ---------------- Q15 ----------------
    // Typed: "Solar System", "Sun", "Moon", "mass" and "gravity" stay out of the shared text, because their cards name the answers.
    { id: "2Q15", topic: T("Trái Đất đã được hình thành như thế nào", "How the Earth was formed"),
      stim: [TXT("Trái Đất là một hành tinh.", "The Earth is a planet.")], items: [
      { id: "a", marks: 2, ask: T("Hoàn thành câu mô tả Trái Đất được hình thành thế nào: «Trái Đất được hình thành khi bụi và …(1)… bị kéo lại với nhau bởi …(2)…».",
          "Complete the sentence to describe how the Earth was formed: 'The Earth was formed when dust and …(1)… were pulled together by …(2)….'"),
        fields: [txt(T("chỗ trống 1", "blank 1"), "gas", ["gases", "chất khí"]),
          txt(T("chỗ trống 2", "blank 2"), "gravity", ["gravitational force", "force of gravity", "gravitational attraction", "gravitational pull", "lực hấp dẫn", "hấp dẫn"])],
        think: [T("Bài 3.2, ý 5: tinh vân là một đám mây gồm hai thứ. Câu đã cho một thứ (bụi); thứ kia là gì?", "Lesson 3.2, idea 5: a nebula is a cloud made of two things. The sentence gives one (dust); what is the other?"),
          T("Lực nào làm mọi vật kéo nhau lại gần, và mạnh lên khi vật có nhiều chất hơn (bài 3.2, ý 7)?", "Which force pulls all objects towards each other, and gets stronger as an object gathers more matter (lesson 3.2, idea 7)?")],
        links: [L(3, "3.2", 4), L(3, "3.2", 6)],
        answer: A("«Trái Đất được hình thành khi bụi và chất khí (gas) bị kéo lại với nhau bởi lực hấp dẫn (gravity).»", "'The Earth was formed when dust and gas were pulled together by gravity.'",
          "Bài 3.2, ý 5: tinh vân là đám mây bụi và khí trong vũ trụ; ý 7: các hạt bụi, khí hút nhau, dính lại; khối lượng tăng thì lực hấp dẫn tăng, hút thêm bụi khí. Vậy chỗ trống 1 là khí (gas), chỗ trống 2 là lực hấp dẫn (gravity).",
          "Lesson 3.2, idea 5: a nebula is a cloud of dust and gas in space; idea 7: the bits of dust and gas attract each other and stick together; as the mass grows, gravity grows and pulls in more. So blank 1 is gas and blank 2 is gravity.") }
    ] }
  ] });
})();

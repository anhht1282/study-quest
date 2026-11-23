// 📝 Kiểm tra cuối Học kì 1 (End of Term 1 Test), Paper 2 (10 câu, 40 phút). Format: EXAM_GUIDE.md.
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };
  const txt = function (label, answer, accept) { return { type: "text", label: label, answer: answer, accept: accept || [] }; };
  const mc = function (label, choices, answer) { return { type: "mc", label: label, choices: choices, answer: answer }; };
  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "eot1"; });
  if (!ex) { ex = { id: "eot1", book: "s7", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Kiểm tra cuối Học kì 1 (End of Term 1 Test)", "End of Term 1 Test");
  ex.note = T("Hai đề, mỗi đề 40 phút: Paper 1 (8 câu) và Paper 2 (10 câu).", "Two papers, 40 minutes each: Paper 1 (8 questions) and Paper 2 (10 questions).");

  // ---- Paper material, redrawn (printed figures and tables only) ----
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const SVG = function (svg, vi, en) { return { type: "svg", svg: svg, caption: T(vi, en) }; };
  const TABLE = function (cap, head, rows) { return { type: "table", caption: cap, head: head, rows: rows, rowHead: true }; };
  const OPEN = function (w, h) { return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' font-family='sans-serif'>"; };
  const tx = function (x, y, s, anchor, size, bold) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "' text-anchor='" + (anchor || "middle") + "'" +
      (bold ? " font-weight='bold'" : "") + ">" + s + "</text>";
  };
  const ln = function (x1, y1, x2, y2, w) { return "<line x1='" + x1 + "' y1='" + y1 + "' x2='" + x2 + "' y2='" + y2 + "'" + (w ? " stroke-width='" + w + "'" : "") + "/>"; };
  const dot = function (x, y, r, op) {
    return "<circle cx='" + x + "' cy='" + y + "' r='" + r + "'" + (op ? " fill='currentColor' fill-opacity='" + op + "'" : "") + "/>";
  };
  const g = function (x, y, rot, inner) { return "<g transform='translate(" + x + " " + y + ")" + (rot ? " rotate(" + rot + ")" : "") + "'>" + inner + "</g>"; };
  const DARK = 0.8, GREY = 0.35;

  // Q2: a small feather (vane + quill), drawn along its own x-axis.
  const FEATHER = "<path d='M-13 0 Q-2 -8 13 -1 Q0 6 -13 0 Z' fill='currentColor' fill-opacity='0.2' stroke-width='1.2'/>" + ln(-16, 1, 14, -1, 1.2);
  const Q2_SETUP = OPEN(340, 175) +
    "<rect x='154' y='12' width='26' height='60'/>" + tx(167, 30, "N") + tx(167, 66, "S") +
    "<rect x='95' y='72' width='144' height='20' rx='10' fill='currentColor' fill-opacity='0.55'/>" +
    g(165, 104, -6, "<path d='M-48 4 Q-10 -12 46 0 Q10 14 -48 4 Z' fill='currentColor' fill-opacity='0.2'/>" + ln(-56, 8, 44, -1, 1.2)) +
    dot(168, 120, 10, DARK) +
    "<g stroke-width='1'>" + ln(180, 34, 250, 22) + ln(100, 80, 62, 62) + ln(205, 104, 250, 96) + ln(177, 124, 250, 148) + "</g>" +
    tx(254, 26, "magnet", "start") + tx(58, 60, "lid", "end") + tx(254, 100, "feather", "start") + tx(254, 152, "iron ball", "start") + "</svg>";
  // Q2: the four sealed tubes 0.5 s after the magnet is removed (positions as on the paper).
  const Q2_TUBES = (function () {
    const tube = function (cx, name, featherY, featherRot, ballY, ballDx) {
      return "<rect x='" + (cx - 26) + "' y='10' width='52' height='9' rx='4' fill='currentColor' fill-opacity='0.55'/>" +
        "<path d='M" + (cx - 18) + " 19 V196 M" + (cx + 18) + " 19 V196'/>" +
        "<rect x='" + (cx - 28) + "' y='196' width='56' height='9' rx='2' fill='currentColor' fill-opacity='0.55'/>" +
        g(cx - 2, featherY, featherRot, FEATHER) + dot(cx + (ballDx || 0), ballY, 4.5, DARK) + tx(cx, 226, name, "middle", 15, true);
    };
    return OPEN(340, 236) + tube(50, "A", 62, -35, 158) + tube(130, "B", 178, 65, 190, -9) + tube(210, "C", 27, -15, 112) + tube(290, "D", 27, -15, 40, 2) + "</svg>";
  })();

  // Q3: particle models of elements X (dark), Y (white) and Z (grey), with the paper's key.
  const Q3_ELEMENTS = OPEN(340, 168) +
    "<rect x='15' y='8' width='92' height='92'/><rect x='124' y='8' width='92' height='92'/><rect x='233' y='8' width='92' height='92'/>" +
    [[36, 40], [36, 57], [80, 26], [88, 42], [58, 84], [74, 76]].map(function (p) { return dot(p[0], p[1], 8.5, DARK); }).join("") +
    [[146, 46], [180, 30], [175, 78]].map(function (p) { return dot(p[0], p[1], 8.5); }).join("") +
    [0, 1, 2, 3].map(function (i) { return dot(247 + 21 * i, 69, 10, GREY) + dot(247 + 21 * i, 89, 10, GREY); }).join("") +
    tx(61, 119, "X", "middle", 14, true) + tx(170, 119, "Y", "middle", 14, true) + tx(279, 119, "Z", "middle", 14, true) +
    dot(22, 148, 7, DARK) + tx(33, 152, "= one atom of X", "start", 12) + dot(132, 148, 7) + tx(143, 152, "= one atom of Y", "start", 12) +
    dot(241, 148, 7, GREY) + tx(252, 152, "= one atom of Z", "start", 12) + "</svg>";
  const Q3_PRODUCT = OPEN(330, 115) + "<rect x='110' y='5' width='110' height='105'/>" +
    [0, 1, 2, 3].map(function (i) { return dot(134 + 21 * i, 77, 10, i % 2 ? DARK : GREY) + dot(134 + 21 * i, 97, 10, i % 2 ? GREY : DARK); }).join("") + "</svg>";

  // Q5: four arthropods A–D, simple outlines (not to scale).
  const Q5_ANIMALS = (function () {
    let s = OPEN(340, 330);
    // A: millipede — a long S-shaped row of segments, a short pair of legs on each.
    let a = "";
    for (let i = 0; i <= 22; i++) {
      const t = i / 22, y = 22 + 112 * t, x = 85 + 32 * Math.sin(t * 2 * Math.PI + 0.6);
      const nx = 85 + 32 * Math.sin((t + 0.01) * 2 * Math.PI + 0.6);
      const side = nx >= x ? 1 : -1;
      a += ln(x + side * 7, y, x + side * 12, y + 3, 1) + dot(x.toFixed(1), y.toFixed(1), 7.5, 0.18);
    }
    a += ln(85 + 32 * Math.sin(0.6) - 3, 16, 85 + 32 * Math.sin(0.6) - 9, 8, 1) + ln(85 + 32 * Math.sin(0.6) + 3, 16, 85 + 32 * Math.sin(0.6) + 8, 8, 1);
    s += a + tx(85, 158, "A", "middle", 15, true);
    // B: crayfish — two big claws, body, segmented tail ending in a fan, long feelers.
    let b = "<ellipse cx='255' cy='68' rx='15' ry='26' fill='currentColor' fill-opacity='0.12'/>";
    for (let i = 0; i < 5; i++) b += "<rect x='" + (245 + i) + "' y='" + (95 + 8 * i) + "' width='" + (20 - 2 * i) + "' height='8' rx='2'/>";
    b += "<path d='M246 136 L236 148 L255 143 L274 148 L264 136 Z'/>";
    b += "<path d='M246 50 L222 34 L214 14' /><path d='M264 50 L288 34 L296 14'/>" +
      "<path d='M214 14 q-10 -6 -6 10 q4 10 12 4 z' fill='currentColor' fill-opacity='0.12'/><path d='M296 14 q10 -6 6 10 q-4 10 -12 4 z' fill='currentColor' fill-opacity='0.12'/>" +
      "<path d='M250 43 Q230 10 205 6' stroke-width='1'/><path d='M260 43 Q280 10 305 6' stroke-width='1'/>";
    [60, 70, 80, 90].forEach(function (y) { b += ln(241, y, 226, y + 6, 1) + ln(269, y, 284, y + 6, 1); });
    s += b + tx(255, 158, "B", "middle", 15, true);
    // C: locust — head, body, long wings, big jumping hind leg, feelers.
    let c = "<ellipse cx='88' cy='250' rx='46' ry='11' fill='currentColor' fill-opacity='0.12'/>" + dot(36, 246, 9, 0.12) + dot(32, 243, 1.8, 1) +
      "<path d='M30 238 Q15 220 4 214' stroke-width='1'/>" +
      "<path d='M55 244 Q100 205 150 196 Q110 228 60 250 Z' fill='currentColor' fill-opacity='0.08'/>" +
      "<path d='M80 252 L118 222 L140 286 L150 290' /><path d='M48 258 L42 280 L36 284' stroke-width='1.2'/><path d='M62 260 L66 282 L60 287' stroke-width='1.2'/>";
    s += c + tx(85, 318, "C", "middle", 15, true);
    // D: crab — wide shell, two claws held up in front, four legs each side, no tail.
    let d = "<ellipse cx='255' cy='252' rx='42' ry='26' fill='currentColor' fill-opacity='0.15'/>" +
      dot(247, 225, 2, 1) + dot(263, 225, 2, 1) +
      "<path d='M228 236 L210 214 L214 196'/><path d='M282 236 L300 214 L296 196'/>" +
      "<path d='M214 196 q-14 -2 -10 12 q10 4 16 -4 z' fill='currentColor' fill-opacity='0.12'/><path d='M296 196 q14 -2 10 12 q-10 4 -16 -4 z' fill='currentColor' fill-opacity='0.12'/>";
    [248, 258, 268, 276].forEach(function (y, i) { d += "<path d='M" + (216 + i) + " " + y + " l-18 " + (4 + 3 * i) + " l-4 10' stroke-width='1.2'/>" + "<path d='M" + (294 - i) + " " + y + " l18 " + (4 + 3 * i) + " l4 10' stroke-width='1.2'/>"; });
    s += d + tx(255, 318, "D", "middle", 15, true);
    return s + tx(335, 328, "NOT TO SCALE", "end", 10) + "</svg>";
  })();

  // Q6(b): four hazard symbols (diamonds) A–D, in the paper's order.
  const Q6_HAZARD = (function () {
    const diamond = function (cx, inner, name) {
      return "<rect x='" + (cx - 26) + "' y='14' width='52' height='52' transform='rotate(45 " + cx + " 40)' stroke-width='3.5'/>" + inner + tx(cx, 98, name, "middle", 15, true);
    };
    const env = function (x) {     // dead tree + dead fish
      return "<path d='M" + (x - 10) + " 52 V24 M" + (x - 10) + " 32 l-7 -6 M" + (x - 10) + " 36 l7 -7 M" + (x - 10) + " 28 l5 -6' stroke-width='2'/>" +
        ln(x - 20, 53, x + 18, 53, 2) + "<ellipse cx='" + (x + 6) + "' cy='48' rx='8' ry='3.5' fill='currentColor'/><path d='M" + (x + 14) + " 48 l5 -4 v8 z' fill='currentColor'/>";
    };
    const flame = function (x) {
      return "<path d='M" + x + " 22 C" + (x + 12) + " 32 " + (x + 13) + " 42 " + (x + 8) + " 50 C" + (x + 6) + " 44 " + (x + 3) + " 42 " + x + " 40 C" + (x - 2) + " 46 " + (x - 5) + " 48 " + (x - 9) + " 50 C" + (x - 14) + " 40 " + (x - 6) + " 32 " + x + " 22 Z' fill='currentColor'/>" +
        "<rect x='" + (x - 15) + "' y='53' width='30' height='3' fill='currentColor' stroke='none'/>";
    };
    const corrode = function (x) {     // two tubes pouring drops onto a bar and onto a hand
      return "<g stroke-width='1.6'><rect x='" + (x - 18) + "' y='22' width='16' height='5' transform='rotate(-15 " + (x - 10) + " 24)'/><rect x='" + (x + 2) + "' y='22' width='16' height='5' transform='rotate(15 " + (x + 10) + " 24)'/>" +
        ln(x - 14, 31, x - 14, 35) + ln(x - 14, 38, x - 14, 42) + ln(x + 14, 31, x + 14, 35) + ln(x + 14, 38, x + 14, 42) +
        "<rect x='" + (x - 22) + "' y='48' width='16' height='5' fill='currentColor'/>" +
        "<path d='M" + (x + 5) + " 54 l4 -8 l3 6 l2 -7 l3 7 l2 -6 l2 8 z' fill='currentColor' fill-opacity='0.5'/></g>";
    };
    const skull = function (x) {
      return "<path d='M" + (x - 16) + " 54 L" + (x + 16) + " 40 M" + (x - 16) + " 40 L" + (x + 16) + " 54' stroke-width='3.5'/>" +
        "<path d='M" + (x - 10) + " 36 A10 11 0 1 1 " + (x + 10) + " 36 V42 H" + (x - 10) + " Z' fill='currentColor'/>" +
        "<circle cx='" + (x - 4) + "' cy='34' r='2.6' fill='white' stroke='none'/><circle cx='" + (x + 4) + "' cy='34' r='2.6' fill='white' stroke='none'/>";
    };
    return OPEN(340, 108) + diamond(45, env(45), "A") + diamond(130, flame(130), "B") + diamond(215, corrode(215), "C") + diamond(300, skull(300), "D") + "</svg>";
  })();

  // Q8: particles in a solid (packed in rows) and in a gas (three, far apart).
  const Q8_STATES = (function () {
    let s = OPEN(300, 140) + "<rect x='30' y='10' width='100' height='100'/><rect x='170' y='10' width='100' height='100'/>";
    for (let r = 0; r < 8; r++) for (let c = 0; c < (r % 2 ? 6 : 7); c++) s += dot(37 + 14 * c + (r % 2 ? 7 : 0), 17 + 12.3 * r, 6.3);
    s += dot(243, 32, 6.3) + dot(190, 92, 6.3) + dot(250, 92, 6.3);
    return s + tx(80, 131, "a solid", "middle", 13, true) + tx(220, 131, "a gas", "middle", 13, true) + "</svg>";
  })();

  // Q9: four diagrams, numbered 1–4 from top to bottom as printed on the paper (not to scale).
  const LUNGS = function (cx, top, k) {   // pair of lungs with windpipe and two branches, k = scale
    const p = function (x, y) { return (cx + k * x).toFixed(1) + " " + (top + k * y).toFixed(1); };
    return "<path d='M" + p(-3, 0) + " V" + (top + k * 22).toFixed(1) + " M" + p(3, 0) + " V" + (top + k * 22).toFixed(1) + "'/>" +
      "<path d='M" + p(0, 22) + " L" + p(-12, 32) + " M" + p(0, 22) + " L" + p(12, 32) + "' />" +
      "<path d='M" + p(-6, 16) + " C" + p(-30, 14) + " " + p(-38, 50) + " " + p(-36, 70) + " C" + p(-26, 74) + " " + p(-10, 70) + " " + p(-6, 62) + " Z' fill='currentColor' fill-opacity='0.15'/>" +
      "<path d='M" + p(6, 16) + " C" + p(30, 14) + " " + p(38, 50) + " " + p(36, 70) + " C" + p(26, 74) + " " + p(10, 70) + " " + p(6, 62) + " Z' fill='currentColor' fill-opacity='0.15'/>";
  };
  const Q9_DIAGRAMS = (function () {
    let s = OPEN(340, 274) + "<g stroke-width='1'><rect x='4' y='4' width='162' height='122'/><rect x='174' y='4' width='162' height='122'/>" +
      "<rect x='4' y='134' width='162' height='122'/><rect x='174' y='134' width='162' height='122'/></g>";
    s += tx(16, 22, "1", "middle", 15, true) + tx(186, 22, "2", "middle", 15, true) + tx(16, 152, "3", "middle", 15, true) + tx(186, 152, "4", "middle", 15, true);
    // 1: head and chest outline with nose/mouth airway, windpipe and lungs
    s += "<ellipse cx='85' cy='30' rx='14' ry='17'/><path d='M79 46 V54 Q50 58 42 72 V122 M91 46 V54 Q120 58 128 72 V122'/>" +
      "<path d='M74 30 Q82 28 84 38 V50' stroke-width='1.2'/>" + LUNGS(85, 50, 0.95);
    // 2: lungs only, larger
    s += LUNGS(255, 18, 1.45);
    // 3: one cell with a nucleus
    s += "<path d='M50 160 C90 150 140 162 138 200 C136 238 70 246 52 226 C40 212 56 200 44 184 C38 172 40 162 50 160 Z'/>" + dot(86, 186, 6, 0.4);
    // 4: a row of tall cells with tiny hairs on top
    for (let i = 0; i < 7; i++) {
      const x = 200 + 18 * i;
      s += "<rect x='" + x + "' y='170' width='18' height='72'/>" + "<ellipse cx='" + (x + 9) + "' cy='" + (205 + (i % 3) * 8) + "' rx='5' ry='8' fill='currentColor' fill-opacity='0.4'/>";
      for (let j = 0; j < 5; j++) s += ln(x + 2 + 3.5 * j, 170, x + 2 + 3.5 * j, 160, 0.8);
    }
    return s + tx(335, 270, "NOT TO SCALE", "end", 10) + "</svg>";
  })();

  const DESC = [T("sinh vật lấy vào và sử dụng chất dinh dưỡng", "organisms take in and use nutrients"),
    T("sinh vật tăng về số lượng", "organisms increase in number"),
    T("sinh vật nhận biết thay đổi và phản ứng lại", "organisms detect changes and respond to them"),
    T("sinh vật phân giải chất dinh dưỡng để giải phóng năng lượng", "organisms break down nutrients to release energy"),
    T("sinh vật thải chất dinh dưỡng ra khỏi cơ thể", "organisms remove nutrients from their bodies"),
    T("sinh vật thay đổi vị trí của mình", "organisms change their position")];
  const FLUID = [T("không khí", "air"), T("dầu đặc", "thick oil"), T("nước", "water")];
  const LETTERS = ["A", "B", "C", "D"];
  const METAL = [T("kim loại", "metal"), T("phi kim", "non-metal")];
  const SOLN = [T("sodium hydroxide (kiềm mạnh)", "sodium hydroxide (strongly alkaline)"), T("nước cất (trung tính)", "distilled water (neutral)"),
    T("citric acid (acid yếu)", "citric acid (weakly acidic)"), T("hydrochloric acid (acid mạnh)", "hydrochloric acid (strongly acidic)")];
  const DIAG = [T("hình 1", "diagram 1"), T("hình 2", "diagram 2"), T("hình 3", "diagram 3"), T("hình 4", "diagram 4")];
  const X_TABLE = TABLE(T("Dữ liệu về nguyên tố X", "Data about element X"), [T("tính chất", "property"), T("tính chất của nguyên tố X", "property of element X")], [
    [T("vẻ ngoài", "appearance"), T("xỉn (không bóng)", "dull")], [T("khối lượng riêng", "density"), T("thấp", "low")],
    [T("tính dễ kéo sợi", "ductility"), T("kém", "poor")], [T("khả năng dẫn điện", "electrical conductivity"), T("tốt", "good")],
    [T("tính dễ dát mỏng", "malleability"), T("giòn", "brittle")], [T("nhiệt độ nóng chảy", "melting point"), T("cao", "high")],
    [T("độ tan trong nước", "solubility in water"), T("không tan", "insoluble")], [T("thể ở nhiệt độ phòng", "state at room temperature"), T("rắn", "solid")]]);

  ex.parts.push({ id: "p2", order: 2, title: T("Paper 2", "Paper 2"), questions: [
    { id: "P2Q1", topic: T("Đặc trưng của sinh vật; virus sống hay không sống?", "Characteristics of living organisms; are viruses alive?"), items: [
      { id: "a", marks: 3, ask: T("Ba đặc trưng của sinh vật sống là cảm ứng, dinh dưỡng và vận động. Chọn mô tả đúng cho mỗi đặc trưng (có 6 mô tả, chỉ 3 cái được dùng).",
          "Three characteristics of living organisms are sensitivity, nutrition and movement. Pick the correct description for each one (6 descriptions, only 3 are used)."),
        fields: [mc(T("cảm ứng (sensitivity)", "sensitivity"), DESC, 2), mc(T("dinh dưỡng (nutrition)", "nutrition"), DESC, 0), mc(T("vận động (movement)", "movement"), DESC, 5)],
        think: [T("Với mỗi đặc trưng, nhớ lại câu định nghĩa trong bài 4.1 (ý 3, 5, 6) rồi tìm mô tả nói cùng một điều.", "For each characteristic, recall its definition in lesson 4.1 (ideas 3, 5, 6) and find the description that says the same thing."),
          T("Cẩn thận với các mô tả 'bẫy': phân giải chất dinh dưỡng lấy năng lượng là một đặc trưng khác; tăng số lượng cũng là một đặc trưng khác.", "Watch the trap descriptions: breaking down nutrients for energy is a different characteristic; increasing in number is another one.")],
        links: [L(4, "4.1", 2), L(4, "4.1", 4), L(4, "4.1", 5)],
        answer: { text: T("Cảm ứng → sinh vật nhận biết thay đổi và phản ứng lại. Dinh dưỡng → sinh vật lấy vào và sử dụng chất dinh dưỡng. Vận động → sinh vật thay đổi vị trí của mình.",
            "Sensitivity → organisms detect changes and respond to them. Nutrition → organisms take in and use nutrients. Movement → organisms change their position."),
          why: T("Bài 4.1, ý 3: dinh dưỡng là lấy thức ăn (chất dinh dưỡng) vào để dùng; ý 5: vận động là thay đổi hình dạng và vị trí cơ thể; ý 6: cảm ứng là nhận biết thay đổi xung quanh. 'Phân giải chất dinh dưỡng để giải phóng năng lượng' là hô hấp (ý 9), 'tăng số lượng' là sinh sản (ý 8), còn 'thải chất dinh dưỡng' không phải đặc trưng nào (bài tiết là thải chất THẢI).",
            "Lesson 4.1, idea 3: nutrition is taking in food (nutrients) to use; idea 5: movement is changing shape and position; idea 6: sensitivity is detecting changes around them. 'Break down nutrients to release energy' is respiration (idea 9), 'increase in number' is reproduction (idea 8), and 'remove nutrients' is no characteristic (excretion removes WASTE).") } },
      { id: "b", marks: 1, ask: T("(b)(i) Virus gây bệnh. Viết một lí do khiến một số nhà khoa học cho rằng virus là vật SỐNG.", "(b)(i) Viruses cause disease. Write one reason why some scientists think viruses are LIVING."),
        think: [T("Trong bảy đặc trưng của sinh vật, virus làm được điều nào — dù chỉ khi đã vào trong một tế bào?", "Of the seven characteristics, which one can a virus do — even if only once it is inside a cell?"),
          T("Bên trong vỏ protein của virus có gì? Thứ đó dùng để làm gì (bài 4.2, ý 5)?", "What is inside a virus's protein coat? What is it for (lesson 4.2, idea 5)?")],
        links: [L(4, "4.2", 8), L(4, "4.2", 4), L(4, "4.2", 11)],
        answer: { text: T("Virus sinh sản được: khi vào trong tế bào sống, nó tạo ra rất nhiều virus mới giống nó (sự nhân lên). (Cũng được: virus chứa RNA – bộ chỉ dẫn để tạo virus mới.)",
            "Viruses can reproduce: inside a living cell they make many new copies of themselves (replication). (Also accepted: they contain RNA – instructions for making new viruses.)"),
          why: T("Bài 4.2, ý 9: virus buộc tế bào sao chép RNA của nó để tạo rất nhiều virus mới — giống đặc trưng sinh sản (bài 4.1, ý 8). Ý 5: bên trong virus có RNA chứa chỉ dẫn tạo virus mới, như vật chất di truyền của sinh vật. Ý 12: các nhà khoa học vẫn chưa thống nhất.",
            "Lesson 4.2, idea 9: a virus makes the cell copy its RNA to produce many new viruses — like the characteristic reproduction (lesson 4.1, idea 8). Idea 5: inside a virus is RNA with the instructions for new viruses, like the genetic material of living things. Idea 12: scientists still disagree.") },
        scheme: [
          { pt: T("Nêu: virus sinh sản / tạo bản sao của chính nó / nhân lên (trong tế bào sống) — hoặc: virus có RNA (vật chất di truyền).", "States: viruses reproduce / make copies of themselves / replicate (inside living cells) — or: they contain RNA (genetic material)."),
            kw: ["reproduce", "copies", "copy", "replicate", "replication", "multiply", "RNA", "sinh sản", "nhân lên", "bản sao", "sao chép"] }
        ] },
      { id: "c", marks: 1, ask: T("(b)(ii) Viết một lí do khiến một số nhà khoa học cho rằng virus là vật KHÔNG SỐNG.", "(b)(ii) Write one reason why some scientists think viruses are NON-LIVING."),
        think: [T("Mọi sinh vật đều được tạo thành từ tế bào. Virus có màng tế bào, tế bào chất không (bài 4.2, ý 3)?", "All organisms are made of cells. Does a virus have a cell membrane or cytoplasm (lesson 4.2, idea 3)?"),
          T("Một virus nằm một mình bên ngoài tế bào thì làm được gì (ý 7)? Nó có ăn, hô hấp, lớn lên không?", "What can a virus do on its own, outside a cell (idea 7)? Does it feed, respire or grow?")],
        links: [L(4, "4.2", 2), L(4, "4.2", 6), L(4, "4.1", 1)],
        answer: { text: T("Virus không có cấu tạo tế bào (không có màng tế bào, không có tế bào chất). (Cũng được: tự nó không sinh sản được, phải vào trong tế bào sống; nó không dinh dưỡng, không hô hấp, không bài tiết, không lớn lên.)",
            "Viruses are not made of cells (no cell membrane, no cytoplasm). (Also accepted: they cannot reproduce on their own – they must get inside a living cell; they do not feed, respire, excrete or grow.)"),
          why: T("Bài 4.2, ý 3: virus không có cấu tạo tế bào — không màng tế bào, không tế bào chất. Ý 7: tự mình virus không làm được gì, phải vào trong tế bào sống mới tạo được bản sao. Bài 4.1, ý 2: sinh vật có đủ bảy đặc trưng — virus thì không.",
            "Lesson 4.2, idea 3: viruses are not made of cells — no membrane, no cytoplasm. Idea 7: on its own a virus can do nothing; it must get inside a living cell to be copied. Lesson 4.1, idea 2: organisms show all seven characteristics — viruses do not.") },
        scheme: [
          { pt: T("Nêu: virus không phải tế bào / không có màng, tế bào chất — hoặc: không tự sinh sản / không ăn, hô hấp, lớn lên khi ở ngoài tế bào.", "States: not made of cells / no membrane or cytoplasm — or: cannot reproduce by itself / does not feed, respire or grow outside a cell."),
            kw: ["not made of cells", "no cells", "not cells", "cell membrane", "cytoplasm", "on its own", "by itself", "outside", "respire", "grow", "feed", "không có tế bào", "không phải tế bào", "tế bào chất", "màng", "tự nó", "một mình", "hô hấp", "lớn lên"] }
        ] }
    ] },

    { id: "P2Q2", topic: T("Thả rơi quả bóng sắt và lông vũ trong ống kín", "Dropping an iron ball and a feather in sealed tubes"),
      stim: [TXT("Angelique khảo sát cách các vật rơi. Bạn ấy dùng một nam châm giữ một quả bóng sắt và một chiếc lông vũ ở mặt dưới một cái nắp:",
          "Angelique investigates how objects fall. She uses a magnet to hold an iron ball and a feather against the underside of a lid:"),
        SVG(Q2_SETUP, "Nam châm (N ở trên, S ở dưới) đặt trên nắp; dưới nắp là chiếc lông vũ và quả bóng sắt bị nam châm giữ lại.", "A magnet (N at the top, S at the bottom) on the lid; under the lid the feather and the iron ball are held by the magnet."),
        TXT("Bạn ấy đậy nắp lên một ống để bịt kín ống, rồi bỏ nam châm ra để bóng và lông vũ cùng bắt đầu rơi. Bạn ấy làm lại với những chất khác nhau chứa trong ống kín, và chụp ảnh mỗi ống 0,5 s sau khi bỏ nam châm. Vị trí của bóng và lông vũ trong ảnh:",
          "She puts the lid on a tube to seal it, then removes the magnet so the ball and feather start to fall at the same time. She repeats this with different contents inside the sealed tube, and photographs each tube 0.5 s after removing the magnet. The positions of the ball and feather in the photos:"),
        SVG(Q2_TUBES, "Bốn ống A–D sau 0,5 s. A: lông vũ mới xuống một đoạn ngắn, bóng đã xuống gần đáy. B: bóng và lông vũ cùng ở đáy. C: lông vũ vẫn sát nắp, bóng ở khoảng giữa ống. D: lông vũ sát nắp, bóng chỉ mới xuống một chút.",
          "Four tubes A–D after 0.5 s. A: the feather has dropped a little, the ball is near the bottom. B: ball and feather are both at the bottom. C: the feather is still at the lid, the ball is about halfway down. D: the feather is at the lid, the ball has hardly moved.")], items: [
      { id: "a", marks: 1, ask: T("Một ống là chân không (ống B — đã cho sẵn). Mỗi ống còn lại chứa không khí, dầu đặc hoặc nước. Chọn chất trong ống A, C và D.",
          "One tube is a vacuum (tube B — given). The other tubes contain air, thick oil or water. Choose what tubes A, C and D contain."),
        fields: [mc(T("ống A", "tube A"), FLUID, 0), mc(T("ống C", "tube C"), FLUID, 2), mc(T("ống D", "tube D"), FLUID, 1)],
        think: [T("Chất trong ống càng 'cản' vật chuyển động thì sau 0,5 s quả bóng càng đi được ít. Xếp ba ống theo quãng đường bóng đã rơi.", "The more the contents push against a moving object, the less far the ball falls in 0.5 s. Rank the three tubes by how far the ball has fallen."),
          T("Bây giờ xếp không khí, nước, dầu đặc: khuấy thìa trong chất nào dễ nhất, chất nào khó nhất?", "Now rank air, water and thick oil: which is easiest to stir a spoon through, and which is hardest?")],
        links: [L(3, "3.3", 5), X(3, "3.3")],
        answer: { text: T("Ống A chứa không khí; ống C chứa nước; ống D chứa dầu đặc.", "Tube A contains air; tube C contains water; tube D contains thick oil."),
          why: T("Bài 3.3, ý 6: vật chuyển động bị lực cản làm chậm lại; lực cản sinh ra vì vật phải đẩy các hạt ra khỏi đường đi. Dầu đặc cản nhiều nhất, rồi đến nước, không khí cản ít nhất. Trong hình, bóng ở D đi ít nhất (dầu đặc), ở C đi được nửa ống (nước), ở A gần chạm đáy (không khí).",
            "Lesson 3.3, idea 6: moving objects are slowed by a resisting force; it comes from having to push the particles out of the way. Thick oil resists most, then water, and air least. In the picture the ball in D has moved least (thick oil), in C about halfway (water), in A nearly to the bottom (air).") } },
      { id: "b", marks: 2, ask: T("Giải thích kết quả ở ống B (chân không).", "Explain the results for tube B (the vacuum)."),
        think: [T("Trong ống B có hạt nào để cản bóng hay lông vũ không? Vậy còn những lực nào tác dụng lên chúng?", "Are there any particles in tube B to push against the ball or the feather? So which force is left acting on them?"),
          T("Ở ống A lông vũ rơi chậm hơn bóng nhiều. Điều gì ở ống B đã khác, khiến hai vật rơi như nhau? (Mở rộng 3.3)", "In tube A the feather falls much more slowly than the ball. What is different in tube B, so the two fall together? (Going further 3.3)")],
        links: [L(3, "3.3", 6), L(3, "3.3", 5), X(3, "3.3")],
        answer: { text: T("Bóng và lông vũ rơi cùng nhau và cùng tới đáy, vì trong chân không không có hạt không khí nên không có lực cản không khí. Lực duy nhất tác dụng lên chúng là lực hấp dẫn (trọng lượng), nên cả hai rơi nhanh như nhau.",
            "The ball and feather fall together and reach the bottom at the same time, because a vacuum has no air particles, so there is no air resistance. The only force on them is gravity (their weight), so both fall at the same rate."),
          why: T("Bài 3.3, ý 7: chân không là khoảng không không có hạt nào; ý 6: lực cản không khí làm vật chậm lại. Mở rộng 3.3: trong không khí lông vũ rơi chậm vì lực cản gần bằng trọng lượng của nó; trong chân không không có lực cản, chỉ còn lực hấp dẫn, nên mọi vật thả cùng lúc chạm đáy cùng lúc — đúng như ống B.",
            "Lesson 3.3, idea 7: a vacuum is a space with no particles; idea 6: air resistance slows moving things. Going further 3.3: in air a feather falls slowly because air resistance nearly equals its weight; in a vacuum there is no air resistance, only gravity, so things dropped together land together — exactly as in tube B.") },
        scheme: [
          { pt: T("Nêu: trong chân không không có hạt (không khí) → không có lực cản không khí.", "States: a vacuum has no (air) particles → no air resistance."),
            kw: ["no air resistance", "no air", "no particles", "no drag", "no resistance", "không có lực cản", "không có không khí", "không có hạt"] },
          { pt: T("Nêu: chỉ còn lực hấp dẫn / trọng lượng, nên bóng và lông vũ rơi nhanh như nhau, cùng chạm đáy.", "States: only gravity / weight acts, so ball and feather fall at the same rate and land together."),
            kw: ["only gravity", "gravity", "weight", "same rate", "same speed", "same time", "together", "lực hấp dẫn", "trọng lượng", "cùng lúc", "như nhau", "cùng nhau"] }
        ] }
    ] },

    { id: "P2Q3", topic: T("Nguyên tố, hợp chất, hỗn hợp qua mô hình hạt", "Elements, compounds and mixtures in particle models"),
      stim: [SVG(Q3_ELEMENTS, "Mô hình hạt của ba nguyên tố. X: các cặp hai nguyên tử đậm, rời xa nhau. Y: ba nguyên tử trắng đứng riêng, rời xa nhau. Z: tám nguyên tử xám xếp sát nhau thành hai hàng ở đáy hộp.",
        "Particle models of three elements. X: pairs of dark atoms, far apart. Y: three single white atoms, far apart. Z: eight grey atoms packed in two rows at the bottom of the box.")], items: [
      { id: "a", marks: 2, ask: T("Viết hai đặc điểm của một nguyên tố.", "Write down two characteristics of an element."),
        think: [T("Nhìn ba hộp X, Y, Z: trong MỖI hộp có mấy loại nguyên tử (mấy màu)?", "Look at boxes X, Y and Z: how many kinds of atom (colours) are in EACH box?"),
          T("Nguyên tố có thể tách thành chất đơn giản hơn không? Và nó có chỗ riêng ở đâu, được viết tắt thế nào? (Bài 2.5, ý 4, 6, 8 và Mở rộng)", "Can an element be broken into simpler substances? Where does it have its own place, and how is it written in short? (Lesson 2.5, ideas 4, 6, 8 and Going further)")],
        links: [L(2, "2.5", 3), L(2, "2.5", 7), X(2, "2.5")],
        answer: { text: T("1. Nguyên tố chỉ gồm một loại nguyên tử (mọi nguyên tử đều giống nhau). 2. Không thể dùng phản ứng hoá học tách nó thành chất đơn giản hơn. (Cũng được: nó có trong bảng tuần hoàn; nó có kí hiệu riêng.)",
            "1. An element is made of only one type of atom (all its atoms are the same). 2. It cannot be broken down into simpler substances by a chemical reaction. (Also accepted: it is in the Periodic Table; it has its own symbol.)"),
          why: T("Bài 2.5, ý 4: chất chỉ gồm một loại nguyên tử là nguyên tố — đúng như mỗi hộp X, Y, Z chỉ có một màu. Mở rộng 2.5: nguyên tố là chất tinh khiết đơn giản nhất, không tách thành chất đơn giản hơn bằng phản ứng hoá học; mỗi nguyên tố có tên, kí hiệu (ý 8) và một ô trong bảng tuần hoàn (ý 6).",
            "Lesson 2.5, idea 4: a substance made of only one kind of atom is an element — just as each box X, Y, Z has only one colour. Going further 2.5: an element is the simplest pure substance and cannot be broken down by a chemical reaction; each element has a name, a symbol (idea 8) and a box in the Periodic Table (idea 6).") },
        scheme: [
          { pt: T("Chỉ gồm một loại nguyên tử / mọi nguyên tử giống nhau.", "Made of only one type of atom / all atoms the same."), kw: ["one type", "one kind", "same atoms", "same type", "only one", "một loại", "giống nhau"] },
          { pt: T("Không tách được thành chất đơn giản hơn (bằng phản ứng hoá học).", "Cannot be broken down into simpler substances (by a chemical reaction)."), kw: ["broken down", "simpler", "split", "đơn giản hơn", "không tách", "không thể tách"] },
          { pt: T("Có trong bảng tuần hoàn / có kí hiệu riêng / là chất tinh khiết.", "Is in the Periodic Table / has its own symbol / is a pure substance."), kw: ["periodic table", "symbol", "pure", "bảng tuần hoàn", "kí hiệu", "ký hiệu", "tinh khiết"] }
        ] },
      { id: "b", marks: 2, stim: [SVG(Q3_PRODUCT, "Mô hình hạt của chất tạo thành khi X phản ứng với Z: nguyên tử X (đậm) và nguyên tử Z (xám) xếp xen kẽ, sát nhau thành hai hàng.", "Particle model of the substance made when X reacts with Z: X atoms (dark) and Z atoms (grey) alternate, packed together in two rows.")],
        ask: T("Nguyên tố X phản ứng với nguyên tố Z. Nhìn mô hình hạt của chất tạo thành: đó là hợp chất hay hỗn hợp? (giải thích trên giấy)", "Element X reacts with element Z. Look at the particle model of the substance made: compound or mixture? (explain on paper)"),
        fields: [mc("", [T("hợp chất", "compound"), T("hỗn hợp", "mixture")], 0)],
        think: [T("X và Z đã PHẢN ỨNG. Phản ứng hoá học tạo ra chất mới hay chỉ trộn lẫn hai chất?", "X and Z have REACTED. Does a chemical reaction make a new substance or just mix two substances?"),
          T("Trong hình, các nguyên tử khác loại có gắn chặt vào nhau theo một kiểu đều đặn không? Câu giải thích nên nói điều đó.", "In the picture, are the different atoms joined to each other in a regular pattern? Your explanation should say so.")],
        links: [L(2, "2.6", 6), L(2, "2.6", 0), X(2, "2.6")],
        answer: { text: T("Hợp chất: hai loại nguyên tử khác nhau (X và Z) liên kết chặt với nhau, xếp xen kẽ đều đặn, tạo thành một chất mới.",
            "Compound: two different kinds of atom (X and Z) are bonded (joined) together in a regular alternating pattern, making a new substance."),
          why: T("Bài 2.6, ý 1: chất gồm nhiều loại nguyên tử khác nhau gắn chặt với nhau là hợp chất; ý 7: sơ đồ hạt có nguyên tử khác loại liên kết với nhau là hợp chất. Mở rộng 2.6: trong sodium chloride các nguyên tử xếp xen kẽ thành mạng — giống hệt hình này.",
            "Lesson 2.6, idea 1: a substance of different kinds of atom joined together is a compound; idea 7: a particle diagram with different atoms bonded together shows a compound. Going further 2.6: in sodium chloride the atoms alternate in a big lattice — just like this picture.") } },
      { id: "c", marks: 1, ask: T("Vẽ mô hình hạt của một hỗn hợp gồm hai nguyên tố X và Y (dùng kí hiệu đậm/trắng như đề).", "Draw a particle model of a mixture of elements X and Y (use the dark/white key from the paper)."),
        think: [T("Nhìn lại hộp X và hộp Y ở trên: hạt của X trông thế nào (đứng riêng hay theo cặp), hạt của Y thế nào?", "Look again at boxes X and Y above: what does a particle of X look like (single or pairs), and a particle of Y?"),
          T("Hỗn hợp: các chất trộn lẫn nhưng KHÔNG liên kết với nhau. Không được có nguyên tử X gắn vào nguyên tử Y.", "Mixture: substances mixed but NOT joined. No X atom may be stuck to a Y atom.")],
        links: [L(2, "2.7", 3), L(2, "2.7", 5), L(2, "2.6", 6)],
        answer: { text: T("Trong một khung: vài cặp nguyên tử đậm (hạt X, giống hộp X) và vài nguyên tử trắng đứng riêng (hạt Y) nằm xen lẫn nhau; không có nguyên tử đậm nào gắn với nguyên tử trắng.",
            "In a box: some pairs of dark atoms (X particles, as in box X) and some single white atoms (Y particles) mixed together; no dark atom is joined to a white atom."),
          why: T("Bài 2.7, ý 4: trong hỗn hợp mỗi chất giữ nguyên, không liên kết với chất kia; ý 6: hỗn hợp gồm nhiều loại hạt trộn lẫn. Bài 2.6, ý 7: nếu nguyên tử khác loại liên kết với nhau thì là hợp chất — nên hình hỗn hợp không được có X gắn với Y. Giữ đúng dạng hạt của X (cặp) và Y (đơn) như đề vẽ.",
            "Lesson 2.7, idea 4: in a mixture each substance stays as it is, not joined to the other; idea 6: a mixture has different kinds of particle mixed together. Lesson 2.6, idea 7: different atoms bonded together make a compound — so the mixture drawing must not join X to Y. Keep X's particles as pairs and Y's as singles, as on the paper.") },
        scheme: [
          { pt: T("Vẽ cả hạt X (cặp nguyên tử đậm) và hạt Y (nguyên tử trắng) trộn lẫn, không có X gắn với Y.", "Draws X particles (dark pairs) and Y particles (white atoms) mixed, with no X joined to Y."),
            kw: ["mixed", "not joined", "separate", "pairs", "trộn", "không liên kết", "không gắn", "riêng", "cặp"] }
        ] }
    ] },

    { id: "P2Q4", topic: T("Các giai đoạn của vòng tuần hoàn của nước", "The stages of the water cycle"),
      stim: [TXT("Hoàn thành các câu về vòng tuần hoàn của nước:\n(1) Nhiệt từ Mặt Trời làm nước ở biển, sông và hồ …(1)… .\n(2) Mây hình thành khi hơi nước trong không khí …(2)… .\n(3) Nước rơi xuống dưới dạng mưa được gọi là …(3)… .\n(4) Một phần nước này thấm VÀO bên trong mặt đất. Nước này được gọi là …(4)… .",
        "Complete these sentences about the water cycle:\n(1) Heat from the Sun causes water in seas, rivers and lakes to …(1)… .\n(2) Clouds form when water vapour in the air …(2)… .\n(3) Water falling as rain is called …(3)… .\n(4) Some of this water filters INTO the Earth's surface. This water is called …(4)… .")], items: [
      { id: "a", marks: 4, ask: T("Điền bốn từ còn thiếu (mỗi chỗ một từ khoa học).", "Fill in the four missing words (one science word for each gap)."),
        fields: [txt("1", "evaporate", ["evaporates", "evaporation", "evaporating", "bay hơi", "bốc hơi", "sự bay hơi"]),
          txt("2", "condenses", ["condense", "condensation", "condensing", "ngưng tụ", "sự ngưng tụ"]),
          txt("3", "precipitation", ["giáng thủy", "giáng thuỷ", "sự giáng thủy"]),
          txt("4", "groundwater", ["ground water", "nước ngầm"])],
        think: [T("(1) và (2) là hai lần nước đổi thể: lỏng → khí rồi khí → lỏng. Mỗi lần đổi thể có tên riêng (bài 2.4, ý 3 và 4).", "(1) and (2) are two changes of state: liquid → gas, then gas → liquid. Each change has its own name (lesson 2.4, ideas 3 and 4)."),
          T("(3) Mưa, tuyết, mưa đá có chung một tên khoa học (bài 2.4, ý 5). (4) Nước nằm trong đất và đá dưới mặt đất có tên ở ý 7.", "(3) Rain, snow and hail share one science name (lesson 2.4, idea 5). (4) Water held in the soil and rocks underground is named in idea 7.")],
        links: [L(2, "2.4", 2), L(2, "2.4", 3), L(2, "2.4", 4), L(2, "2.4", 6)],
        answer: { text: T("(1) bay hơi (evaporate); (2) ngưng tụ (condenses); (3) giáng thủy (precipitation); (4) nước ngầm (groundwater).",
            "(1) evaporate; (2) condenses; (3) precipitation; (4) groundwater."),
          why: T("Bài 2.4, ý 3: năng lượng Mặt Trời làm nước ấm lên và một phần bay hơi thành hơi nước; ý 4: hơi nước lên cao, lạnh đi và ngưng tụ thành giọt nước nhỏ tạo mây; ý 5: nước rơi xuống thành mưa, tuyết, mưa đá là giáng thủy; ý 7: phần nước thấm vào đất và đá là nước ngầm.",
            "Lesson 2.4, idea 3: the Sun's energy warms water and some of it evaporates into water vapour; idea 4: the vapour rises, cools and condenses into tiny droplets that make clouds; idea 5: water falling as rain, snow or hail is precipitation; idea 7: water that soaks into soil and rock is groundwater.") } }
    ] },

    { id: "P2Q5", topic: T("Dùng khoá phân loại để gọi tên bốn động vật chân khớp", "Using a key to name four arthropods"),
      stim: [SVG(Q5_ANIMALS, "Bốn động vật chân khớp (không theo tỉ lệ). A: thân dài cong hình chữ S, rất nhiều đốt và chân. B: hai càng lớn, thân có đuôi nhiều đốt tận cùng bằng hình quạt. C: có cánh dài, chân sau to để nhảy, có râu. D: mai rộng, hai càng, tám chân, không có đuôi.",
          "Four arthropods (not to scale). A: long S-shaped body with many segments and legs. B: two big claws, a body with a segmented tail ending in a fan. C: long wings, big back legs for jumping, feelers. D: wide shell, two claws, eight legs, no tail."),
        TABLE(T("Khoá phân loại trên đề", "The key on the paper"), ["", T("nhận định", "statement"), T("tiếp theo / tên", "next / name")], [
          ["1a", T("có hai càng", "has two claws"), T("đi tới 2", "go to 2")], ["1b", T("KHÔNG có càng", "does NOT have claws"), T("đi tới 3", "go to 3")],
          ["2a", T("có đuôi chia đốt", "has a segmented tail"), "Orconectes punctimanus"], ["2b", T("KHÔNG có đuôi chia đốt", "does NOT have a segmented tail"), "Cancer pagurus"],
          ["3a", T("có cánh", "has wings"), "Schistocerca gregaria"], ["3b", T("KHÔNG có cánh", "does NOT have wings"), "Enantiulus armatus"]])], items: [
      { id: "a", marks: 2, ask: T("Dùng khoá: viết chữ cái (A, B, C hoặc D) của con vật đúng cạnh mỗi tên.", "Follow the key: write the letter (A, B, C or D) of the correct arthropod next to each name."),
        fields: [mc("Orconectes punctimanus", LETTERS, 1), mc("Cancer pagurus", LETTERS, 3), mc("Schistocerca gregaria", LETTERS, 2), mc("Enantiulus armatus", LETTERS, 0)],
        think: [T("Làm từng con một, luôn bắt đầu từ cặp 1. Con này có càng không? Câu trả lời chỉ cho em cặp tiếp theo.", "Take one animal at a time and always start at pair 1. Does it have claws? The answer sends you to the next pair."),
          T("Hai con có càng khác nhau ở phần đuôi; hai con không có càng khác nhau ở chỗ có cánh hay không.", "The two animals with claws differ in their tail; the two without claws differ in whether they have wings.")],
        links: [L(4, "4.4", 5), L(4, "4.4", 6), L(4, "4.4", 1)],
        answer: { text: T("Orconectes punctimanus – B; Cancer pagurus – D; Schistocerca gregaria – C; Enantiulus armatus – A.",
            "Orconectes punctimanus – B; Cancer pagurus – D; Schistocerca gregaria – C; Enantiulus armatus – A."),
          why: T("Bài 4.4, ý 6–7: khoá kiểu cặp nhận định — chọn một nhận định trong mỗi cặp, con số chỉ cặp tiếp theo. B và D có hai càng → cặp 2: B có đuôi chia đốt (2a), D không (2b). A và C không có càng → cặp 3: C có cánh (3a), A không có cánh (3b).",
            "Lesson 4.4, ideas 6–7: a paired-statement key — choose one statement in each pair, and the number sends you to the next pair. B and D have two claws → pair 2: B has a segmented tail (2a), D does not (2b). A and C have no claws → pair 3: C has wings (3a), A has none (3b).") } }
    ] },

    { id: "P2Q6", topic: T("Chất chỉ thị vạn năng và kí hiệu cảnh báo", "Universal indicator and hazard symbols"),
      stim: [TXT("Angelique có bốn chai dung dịch W, X, Y, Z đã mất nhãn. Bạn ấy thử mỗi dung dịch bằng chất chỉ thị vạn năng (Universal Indicator).",
          "Angelique has bottles of four different solutions W, X, Y and Z. The bottles have lost their names. She tests each one with Universal Indicator."),
        TABLE(T("Kết quả của Angelique", "Angelique's results"), [T("dung dịch", "solution"), T("màu khi thêm chất chỉ thị vạn năng", "colour when Universal Indicator added")],
          [["W", T("xanh lục", "green")], ["X", T("vàng", "yellow")], ["Y", T("tím", "purple")], ["Z", T("đỏ", "red")]])], items: [
      { id: "a", marks: 3, ask: T("Nối mỗi dung dịch W, X, Y, Z (theo màu trong bảng) với tên của nó.", "Match each solution W, X, Y, Z (from the colour in the table) to its name."),
        fields: [mc("W", SOLN, 1), mc("X", SOLN, 2), mc("Y", SOLN, 0), mc("Z", SOLN, 3)],
        think: [T("Xếp bốn màu theo thứ tự trên thang màu chất chỉ thị vạn năng, từ đầu acid mạnh tới đầu kiềm mạnh.", "Put the four colours in order along the universal indicator colour scale, from the strong-acid end to the strong-alkali end."),
          T("Màu ở giữa thang là trung tính; hai đầu là mạnh nhất; màu nằm gần giữa là yếu.", "The middle colour is neutral; the two ends are the strongest; colours near the middle are weak.")],
        links: [X(8, "8.2"), L(5, "5.6", 6), L(5, "5.6", 7)],
        answer: { text: T("W (xanh lục) – nước cất; X (vàng) – citric acid; Y (tím) – sodium hydroxide; Z (đỏ) – hydrochloric acid.",
            "W (green) – distilled water; X (yellow) – citric acid; Y (purple) – sodium hydroxide; Z (red) – hydrochloric acid."),
          why: T("Mở rộng 8.2: thang màu chất chỉ thị vạn năng là đỏ (acid mạnh) → cam, vàng (acid yếu) → xanh lục (trung tính) → xanh lam (kiềm yếu) → tím (kiềm mạnh). Áp vào bảng: Z đỏ là acid mạnh, X vàng là acid yếu, W xanh lục là trung tính, Y tím là kiềm mạnh.",
            "Going further 8.2: the universal indicator colours run red (strong acid) → orange, yellow (weak acid) → green (neutral) → blue (weak alkali) → purple (strong alkali). In the table: Z red = strong acid, X yellow = weak acid, W green = neutral, Y purple = strong alkali.") } },
      { id: "b", marks: 1, stim: [SVG(Q6_HAZARD, "Bốn kí hiệu cảnh báo hình thoi A–D. A: cây chết và con cá chết. B: ngọn lửa. C: hai ống nghiệm nhỏ giọt xuống một tấm vật liệu và một bàn tay. D: đầu lâu xương chéo.",
          "Four diamond hazard symbols A–D. A: a dead tree and a dead fish. B: a flame. C: two test tubes dripping onto a piece of material and a hand. D: a skull and crossbones.")],
        ask: T("Kí hiệu cảnh báo nào được dán lên chai đựng một chất lỏng ăn mòn (như acid mạnh)?", "Which hazard symbol is put onto a bottle containing a corrosive liquid (such as a strong acid)?"),
        fields: [mc("", LETTERS, 2)],
        think: [T("Chất ăn mòn làm gì với da và với vật liệu khi bị nhỏ lên (bài 5.5, ý 2)? Kí hiệu nào vẽ đúng cảnh đó?", "What does a corrosive substance do to skin and to materials when it is dripped on them (lesson 5.5, idea 2)? Which symbol draws that?"),
          T("Loại trừ: ngọn lửa là dễ cháy, đầu lâu là độc, cây và cá chết là hại môi trường.", "Rule out: the flame means flammable, the skull means toxic, the dead tree and fish mean harmful to the environment.")],
        links: [L(5, "5.5", 7), L(5, "5.5", 1)],
        answer: { text: T("C — kí hiệu hai ống nghiệm nhỏ chất lỏng làm hỏng bề mặt vật liệu và bàn tay.", "C — the symbol with two test tubes dripping liquid that eats into a surface and a hand."),
          why: T("Bài 5.5, ý 8: các kí hiệu cảnh báo gồm dễ nổ, dễ cháy, oxi hoá, ăn mòn; ý 2: acid mạnh ăn mòn, hoà tan da, gây bỏng. Kí hiệu ăn mòn vẽ chất lỏng nhỏ từ ống nghiệm làm hỏng vật liệu và tay — là hình C. B (lửa) là dễ cháy, D (đầu lâu) là độc (ý 9), A là hại môi trường.",
            "Lesson 5.5, idea 8: hazard symbols include explosive, flammable, oxidising and corrosive; idea 2: strong acids are corrosive, dissolving skin and causing burns. The corrosive symbol shows liquid dripping from test tubes and damaging a material and a hand — symbol C. B (flame) is flammable, D (skull) is toxic (idea 9), A is harmful to the environment.") } }
    ] },

    { id: "P2Q7", topic: T("Xếp sáu chất vào kim loại hoặc phi kim", "Sorting six substances into metals and non-metals"),
      stim: [TABLE(T("Thông tin Ahmed tìm được về sáu chất", "Information Ahmed finds about six substances"), [T("chất", "substance"), T("tính chất", "property")],
        [["A", T("nhiệt độ sôi cao", "high boiling point")], ["B", T("nhiệt độ nóng chảy thấp", "low melting point")], ["C", T("là chất khí ở nhiệt độ phòng", "gas at room temperature")],
          ["D", T("sáng bóng", "shiny")], ["E", T("có từ tính", "magnetic")], ["F", T("dễ kéo sợi", "ductile")]])], items: [
      { id: "a", marks: 2, ask: T("Dùng tính chất trong bảng để xếp sáu chất vào nhóm kim loại hoặc phi kim. (E – có từ tính – là kim loại, đã làm mẫu.)", "Use the properties to sort the six substances into metals and non-metals. (E, magnetic, is a metal — done for you.)"),
        fields: [mc("A", METAL, 0), mc("B", METAL, 1), mc("C", METAL, 1), mc("D", METAL, 0), mc("F", METAL, 0)],
        think: [T("Với mỗi tính chất, hỏi: điều này thường đúng với kim loại hay với phi kim (bài 5.1)?", "For each property ask: is this usually true of metals or of non-metals (lesson 5.1)?"),
          T("Nghĩ tới ví dụ quen thuộc: sắt, đồng (kim loại) và oxygen, lưu huỳnh (phi kim). Tính chất đó giống bên nào?", "Think of familiar examples: iron and copper (metals), oxygen and sulfur (non-metals). Which side does the property fit?")],
        links: [L(5, "5.1", 1), L(5, "5.1", 2), L(5, "5.1", 3), L(5, "5.1", 10), X(5, "5.1")],
        answer: { text: T("Kim loại: A (nhiệt độ sôi cao), D (sáng bóng), E, F (dễ kéo sợi). Phi kim: B (nhiệt độ nóng chảy thấp), C (chất khí ở nhiệt độ phòng).",
            "Metal: A (high boiling point), D (shiny), E, F (ductile). Non-metal: B (low melting point), C (gas at room temperature)."),
          why: T("Bài 5.1: kim loại sáng bóng (ý 2), dễ kéo sợi (ý 3), nhiệt độ sôi cao (ý 4), một số có từ tính (ý 6); nhiều phi kim là chất khí (ý 11). Mở rộng 5.1: phần lớn phi kim có nhiệt độ nóng chảy thấp. So từng tính chất trong bảng với các ý này.",
            "Lesson 5.1: metals are shiny (idea 2), ductile (idea 3), have high boiling points (idea 4), and some are magnetic (idea 6); many non-metals are gases (idea 11). Going further 5.1: most non-metals have low melting points. Match each property in the table to these facts.") } }
    ] },

    { id: "P2Q8", topic: T("Giải thích tính chất của chất rắn và chất khí bằng các hạt", "Explaining solids and gases with particles"),
      stim: [SVG(Q8_STATES, "Hai hộp. 'a solid': rất nhiều hạt xếp sát nhau thành hàng đều đặn, lấp kín hộp. 'a gas': chỉ ba hạt, ở cách xa nhau.",
        "Two boxes. 'a solid': many particles packed tightly in regular rows, filling the box. 'a gas': only three particles, far apart.")], items: [
      { id: "a", marks: 2, ask: T("Chất khí dễ bị nén (ép nhỏ lại) nhưng chất rắn thì không. Giải thích vì sao.", "Gases are easily compressed (squashed) but solids are not. Explain why."),
        think: [T("Nhìn hai hộp: giữa các hạt của chất khí có gì? Giữa các hạt của chất rắn thì sao?", "Look at the two boxes: what is between the particles of the gas? And between the particles of the solid?"),
          T("Nén một chất nghĩa là đẩy các hạt lại gần nhau hơn. Ở chất nào còn chỗ để làm vậy?", "Compressing means pushing the particles closer together. In which one is there room to do that?")],
        links: [L(2, "2.1", 7), L(2, "2.1", 6), L(2, "2.1", 1), L(2, "2.1", 3)],
        answer: { text: T("Trong chất khí, các hạt ở rất xa nhau, giữa chúng có nhiều khoảng trống, nên ép vào thì hạt bị đẩy lại gần nhau hơn. Trong chất rắn, các hạt đã xếp sát, chạm nhau, không còn khoảng trống để dồn lại.",
            "In a gas the particles are far apart with lots of space between them, so when squashed they can be pushed closer together. In a solid the particles are already packed tightly, touching, with no space to move closer."),
          why: T("Bài 2.1, ý 8: trong chất khí, hạt ở rất xa nhau; ý 7: trong chất rắn, hạt xếp trật tự, khít nhau. Ý 2 và 4: chất rắn không nén được, chất khí rất dễ nén. Hai hộp trong đề cho thấy đúng điều đó: hộp khí gần như trống, hộp rắn kín hạt.",
            "Lesson 2.1, idea 8: in a gas the particles are far apart; idea 7: in a solid they are in a fixed, tightly packed pattern. Ideas 2 and 4: solids cannot be compressed, gases are easily compressed. The two boxes show exactly that: the gas box is nearly empty, the solid box is full.") },
        scheme: [
          { pt: T("Hạt chất khí ở xa nhau / có nhiều khoảng trống, nên ép được lại gần nhau.", "Gas particles are far apart / have lots of space, so they can be pushed closer."), kw: ["far apart", "space", "spaces", "gaps", "closer", "xa nhau", "khoảng trống", "khoảng cách", "lại gần"] },
          { pt: T("Hạt chất rắn xếp sát, chạm nhau / không còn khoảng trống.", "Solid particles are tightly packed / touching / have no space."), kw: ["packed", "touching", "close together", "no space", "no gaps", "sát nhau", "khít", "chạm nhau", "không có khoảng trống", "không còn khoảng trống"] }
        ] },
      { id: "b", marks: 2, ask: T("Chất rắn giữ nguyên hình dạng nhưng chất khí lấp đầy bình chứa. Giải thích vì sao.", "Solids keep their own shape but gases fill the container they are put in. Explain why."),
        think: [T("Hạt chất rắn có đi chỗ khác được không, hay chỉ rung tại chỗ? Cái gì giữ chúng lại (bài 2.1, ý 10)?", "Can solid particles move to new places, or do they only vibrate in place? What holds them there (lesson 2.1, idea 10)?"),
          T("Hạt chất khí có bị hút về phía nhau không? Chúng chuyển động thế nào, và đi tới đâu?", "Are gas particles pulled towards each other? How do they move, and where do they end up?")],
        links: [L(2, "2.1", 6), L(2, "2.1", 9), L(2, "2.1", 10)],
        answer: { text: T("Trong chất rắn, các hạt hút nhau mạnh nên bị giữ ở vị trí cố định, chỉ dao động tại chỗ — vì vậy chất rắn giữ hình dạng. Trong chất khí, các hạt hầu như không hút nhau, chuyển động tự do và nhanh theo mọi hướng, nên lan ra lấp đầy cả bình.",
            "In a solid the particles attract each other strongly, so they are held in fixed positions and only vibrate — so the solid keeps its shape. In a gas the particles have (almost) no attraction, and move freely and quickly in all directions, so they spread out to fill the whole container."),
          why: T("Bài 2.1, ý 7: trong chất rắn hạt xếp trật tự cố định và chỉ dao động tại chỗ; ý 10: lực hút giữa các hạt quyết định chất có chảy, đổi hình được không; ý 11: hạt khí không hút nhau nên khí không có hình dạng cố định. Ý 4: chất khí lấp đầy mọi bình chứa kín.",
            "Lesson 2.1, idea 7: in a solid the particles are in a fixed pattern and only vibrate; idea 10: the attraction between particles decides whether a substance can flow and change shape; idea 11: gas particles do not attract each other, so a gas has no fixed shape. Idea 4: a gas fills any closed container.") },
        scheme: [
          { pt: T("Rắn: hạt ở vị trí cố định / hút nhau mạnh / chỉ dao động tại chỗ.", "Solid: particles in fixed positions / strong attraction / only vibrate."), kw: ["fixed", "vibrate", "strong", "attract", "held", "cố định", "dao động", "hút nhau", "tại chỗ"] },
          { pt: T("Khí: hạt chuyển động tự do, nhanh, mọi hướng / không hút nhau → lan ra khắp bình.", "Gas: particles move freely, quickly, in all directions / no attraction → spread to fill the container."), kw: ["move freely", "freely", "all directions", "spread", "no attraction", "random", "tự do", "mọi hướng", "lan ra", "không hút"] }
        ] }
    ] },

    { id: "P2Q9", topic: T("Hệ hô hấp: tế bào, mô, cơ quan, hệ cơ quan", "The respiratory system: cells, tissues, organs, organ system"),
      stim: [TXT("Câu hỏi này về hệ hô hấp của người. Bên phải đề có bốn hình (ở đây đánh số 1–4 theo thứ tự từ trên xuống của đề); chỉ ba hình được dùng.",
          "This question is about the human respiratory system. The paper shows four diagrams (numbered 1–4 here in the paper's top-to-bottom order); only three are used."),
        SVG(Q9_DIAGRAMS, "Hình 1: phần thân trên của người với đường dẫn khí từ mũi, ống khí và hai lá phổi. Hình 2: chỉ hai lá phổi với ống khí. Hình 3: một tế bào có nhân. Hình 4: một hàng tế bào cao xếp sát nhau, mặt trên có nhiều lông nhỏ.",
          "Diagram 1: a person's upper body with the airway from the nose, the windpipe and both lungs. Diagram 2: just the two lungs with the windpipe. Diagram 3: one cell with a nucleus. Diagram 4: a row of tall cells side by side with tiny hairs on top.")], items: [
      { id: "a", marks: 2, ask: T("Chọn hình đúng cho mỗi mô tả.", "Pick the correct diagram for each description."),
        fields: [mc(T("nhóm tế bào cùng phối hợp thực hiện một chức năng", "group of cells working together to do the same function"), DIAG, 3),
          mc(T("nhóm mô cùng phối hợp thực hiện một chức năng", "group of tissues working together to do the same function"), DIAG, 1),
          mc(T("nhóm cơ quan cùng phối hợp hoạt động", "group of organs working together"), DIAG, 0)],
        think: [T("Mỗi mô tả là một bậc trong thang 'tế bào → mô → cơ quan → hệ cơ quan' (bài 1.4, ý 9). Mô tả nào ứng với bậc nào?", "Each description is one step on the ladder 'cell → tissue → organ → organ system' (lesson 1.4, idea 9). Which step is each description?"),
          T("Hình nào chỉ có MỘT tế bào? Hình đó không khớp mô tả nào cả. Hình nào có nhiều tế bào giống nhau? Hình nào có nhiều cơ quan?", "Which diagram shows only ONE cell? It fits none of the descriptions. Which shows many similar cells? Which shows several organs?")],
        links: [L(1, "1.4", 1), L(1, "1.4", 3), L(1, "1.4", 5), L(1, "1.4", 7), L(1, "1.4", 8)],
        answer: { text: T("Nhóm tế bào → hình 4 (một mô: biểu mô có lông). Nhóm mô → hình 2 (một cơ quan: phổi). Nhóm cơ quan → hình 1 (hệ hô hấp). Hình 3 (một tế bào) không dùng.",
            "Group of cells → diagram 4 (a tissue: ciliated epithelium). Group of tissues → diagram 2 (an organ: the lungs). Group of organs → diagram 1 (the respiratory system). Diagram 3 (one cell) is not used."),
          why: T("Bài 1.4, ý 2: mô là nhóm tế bào giống nhau cùng thực hiện một chức năng — hình 4 là biểu mô có lông, lót ống dẫn khí xuống phổi (ý 4). Ý 6: cơ quan gồm nhiều loại mô phối hợp — phổi ở hình 2. Ý 8: hệ cơ quan là nhóm cơ quan phối hợp — hình 1 có mũi, ống khí và phổi cùng làm việc. Hình 3 chỉ là một tế bào.",
            "Lesson 1.4, idea 2: a tissue is a group of similar cells doing one job — diagram 4 is ciliated epithelium, lining the tubes to the lungs (idea 4). Idea 6: an organ is made of several tissues working together — the lungs in diagram 2. Idea 8: an organ system is a group of organs working together — diagram 1 has the nose, windpipe and lungs working as one. Diagram 3 is a single cell.") } }
    ] },

    { id: "P2Q10", topic: T("Nguyên tố X: bằng chứng kim loại và phi kim", "Element X: evidence for metal and non-metal"),
      stim: [TXT("Chen và Aiko tìm hiểu tính chất của kim loại và phi kim. Họ xem dữ liệu về nguyên tố X:", "Chen and Aiko investigate the properties of metals and non-metals. They look at some data about element X:"), X_TABLE], items: [
      { id: "a", marks: 2, ask: T("Chen nêu giả thuyết: 'Nguyên tố X là kim loại vì nó có tính chất của kim loại.' Viết hai bằng chứng trong bảng ủng hộ giả thuyết của Chen.",
          "Chen's hypothesis: 'Element X is a metal because it has the properties of a metal.' Write down two pieces of evidence from the table that support his hypothesis."),
        think: [T("Đi từng hàng trong bảng và hỏi: tính chất này giống kim loại hay giống phi kim (bài 5.1)?", "Go down the table row by row and ask: is this property like a metal or like a non-metal (lesson 5.1)?"),
          T("Kim loại thường dẫn điện thế nào? Nhiệt độ nóng chảy của kim loại thường cao hay thấp? Tính chất nào CHỈ kim loại mới có?", "How well do metals usually conduct electricity? Are metals' melting points usually high or low? Which property belongs ONLY to metals?")],
        links: [L(5, "5.1", 6), L(5, "5.1", 3), X(5, "5.1")],
        answer: { text: T("1. X dẫn điện tốt. 2. X có nhiệt độ nóng chảy cao.", "1. X is a good conductor of electricity. 2. X has a high melting point."),
          why: T("Bài 5.1, ý 7: kim loại dẫn điện tốt; ý 4: phần lớn kim loại có nhiệt độ nóng chảy cao. Trong bảng, 'dẫn điện: tốt' và 'nhiệt độ nóng chảy: cao' giống kim loại. Chú ý: 'là chất rắn' không phải bằng chứng, vì nhiều phi kim (carbon, lưu huỳnh) cũng là chất rắn.",
            "Lesson 5.1, idea 7: metals conduct electricity well; idea 4: most metals have high melting points. In the table, 'electrical conductivity: good' and 'melting point: high' are metal-like. Note: 'it is a solid' is not evidence, because many non-metals (carbon, sulfur) are solids too.") },
        scheme: [
          { pt: T("Dẫn điện tốt.", "Good electrical conductivity / conducts electricity."), kw: ["conductivity", "conducts", "conductor", "electricity", "dẫn điện"] },
          { pt: T("Nhiệt độ nóng chảy cao.", "High melting point."), kw: ["melting", "high melting", "nóng chảy"] }
        ] },   // "solid at room temperature" is not evidence: many non-metals (carbon, sulfur) are solids too
      { id: "b", marks: 2, ask: T("Aiko nêu giả thuyết: 'Nguyên tố X là phi kim vì nó có tính chất của phi kim.' Viết hai bằng chứng trong bảng ủng hộ giả thuyết của Aiko.",
          "Aiko's hypothesis: 'Element X is a non-metal because it has the properties of a non-metal.' Write down two pieces of evidence from the table that support her hypothesis."),
        think: [T("Kim loại thì sáng bóng, dễ dát mỏng, dễ kéo sợi. Hàng nào trong bảng nói NGƯỢC lại những điều đó?", "Metals are shiny, malleable and ductile. Which rows of the table say the OPPOSITE?"),
          T("Một phi kim ở thể rắn khi bị gõ mạnh thì sao (bài 5.1, ý 9)?", "What happens to a solid non-metal when it is hit hard (lesson 5.1, idea 9)?")],
        links: [L(5, "5.1", 8), L(5, "5.1", 2), X(5, "5.2")],
        answer: { text: T("1. X xỉn màu (không sáng bóng). 2. X giòn (không dát mỏng được). (Cũng được: X khó kéo sợi; X có khối lượng riêng thấp.)",
            "1. X is dull (not shiny). 2. X is brittle (not malleable). (Also accepted: X has poor ductility; X has a low density.)"),
          why: T("Bài 5.1, ý 9: gần như mọi phi kim đều xỉn màu và phi kim rắn thì giòn; ý 3: kim loại dễ dát mỏng, dễ kéo sợi — X thì giòn, kéo sợi kém. Mở rộng 5.2: than chì là phi kim nhưng dẫn điện, nên một phép thử riêng lẻ có thể đánh lừa — vì vậy dữ liệu của X ủng hộ được cả hai giả thuyết.",
            "Lesson 5.1, idea 9: almost all non-metals are dull and solid non-metals are brittle; idea 3: metals are malleable and ductile — X is brittle with poor ductility. Going further 5.2: graphite is a non-metal that conducts electricity, so one test alone can mislead — which is why X's data can support both hypotheses.") },
        scheme: [
          { pt: T("Xỉn màu / không sáng bóng.", "Dull / not shiny."), kw: ["dull", "not shiny", "xỉn", "không sáng", "không bóng"] },
          { pt: T("Giòn / không dát mỏng được.", "Brittle / not malleable."), kw: ["brittle", "not malleable", "giòn", "không dát"] },
          { pt: T("Khó kéo sợi (tính dễ kéo sợi kém) / khối lượng riêng thấp.", "Poor ductility / low density."), kw: ["ductility", "poor", "density", "kéo sợi", "khối lượng riêng", "nhẹ"] }
        ] }
    ] }
  ] });
})();

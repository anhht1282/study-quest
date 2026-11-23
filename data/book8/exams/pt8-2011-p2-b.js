// 📝 Progression Test Mathematics Stage 8, Paper 2 (UCLES 2011) – questions 13–24 (part "b").
// Questions 1–12 and the paper header live in pt8-2011-p2-a.js. Format: EXAM_GUIDE.md.
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, n, idea) { return { unit: unit, sec: unit + "." + n, idea: idea }; };
  const X = function (unit, n) { return { unit: unit, sec: unit + "." + n, focus: "extend" }; };
  const txt = function (label, answer, accept) { return { type: "text", label: label, answer: answer, accept: accept || [] }; };
  const mc = function (label, choices, answer) { return { type: "mc", label: label, choices: choices, answer: answer }; };
  const num = function (label, answer, tol, unit) { return { type: "num", label: label, answer: answer, tol: tol || 0, unit: unit || "" }; };
  const A = function (tVi, tEn, wVi, wEn) { return { text: T(tVi, tEn), why: T(wVi, wEn) }; };
  const P = function (vi, en, kw) { return { pt: T(vi, en), kw: kw }; };
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const SVG = function (svg, vi, en) { return { type: "svg", svg: svg, caption: T(vi, en) }; };
  const YN = [T("Có", "Yes"), T("Không", "No")];
  const CALCS = ["56 ÷ 3", "170 ÷ 9", "113 ÷ 6", "131 ÷ 7", "93 ÷ 5"];
  const CALC_PAIRS = [];
  for (let i = 0; i < CALCS.length; i++) for (let j = i + 1; j < CALCS.length; j++) CALC_PAIRS.push(CALCS[i] + "  &  " + CALCS[j]);

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "pt8-2011-p2"; });
  if (!ex) { ex = { id: "pt8-2011-p2", book: "8", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Progression Test Toán Stage 8 – Paper 2 (đề thật 2011)", "Progression Test Maths Stage 8 – Paper 2 (real paper, 2011)");
  ex.note = T("Đề thật của Cambridge: 24 câu, 45 điểm, 55 phút, ĐƯỢC dùng máy tính. Cần thước kẻ, compa, dụng cụ hình học và giấy can.",
    "A real Cambridge paper: 24 questions, 45 marks, 55 minutes, calculator ALLOWED. You need a ruler, geometrical instruments (compasses) and tracing paper.");

  // ---- Redrawn figures (line drawings in currentColor so they follow the theme) ----
  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size, italic) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + (italic ? " font-style='italic'" : "") + ">" + s + "</text>";
  };
  const DASH = " stroke-dasharray='5 4'";
  const ARROW2 = function (x1, y1, x2, y2) {   // a double-headed dimension arrow (horizontal or vertical)
    const h = y1 === y2;
    const a = h ? "M" + (x1 + 6) + " " + (y1 - 4) + " L" + x1 + " " + y1 + " L" + (x1 + 6) + " " + (y1 + 4) + " M" + (x2 - 6) + " " + (y2 - 4) + " L" + x2 + " " + y2 + " L" + (x2 - 6) + " " + (y2 + 4)
      : "M" + (x1 - 4) + " " + (y1 + 6) + " L" + x1 + " " + y1 + " L" + (x1 + 4) + " " + (y1 + 6) + " M" + (x2 - 4) + " " + (y2 - 6) + " L" + x2 + " " + y2 + " L" + (x2 + 4) + " " + (y2 - 6);
    return "<path d='M" + x1 + " " + y1 + " L" + x2 + " " + y2 + " " + a + "' stroke-width='1'/>";
  };

  // Q15: sketch of a regular tetrahedron, edges 5 cm (back edge dashed)
  const Q15_TETRA = SVG0(260, 150) +
    "<path d='M110 12 L50 100 L100 126 L170 98 Z M110 12 L100 126'/><path d='M50 100 L170 98'" + DASH + "/>" +
    "<path d='M44 112 L88 135 M44 112 l9 0 M44 112 l4 8 M88 135 l-9 0 M88 135 l-4 -8' stroke-width='1'/>" + tx(46, 140, "5 cm", "end", 12) +
    tx(255, 60, "NOT TO SCALE", "end", 10) + "</svg>";

  // Q18: boys' bar chart (red 6, blue 4, green 2, yellow 8) and girls' pie chart (red 0–90°, blue 90–135°, green 135–180°, yellow 180–360°)
  let bars = "";
  for (let v = 0; v <= 10; v += 2) bars += "<path d='M40 " + (170 - 13 * v) + " H245' stroke-width='0.5'/>" + tx(34, 174 - 13 * v, String(v), "end", 10);
  [["red", 6], ["blue", 4], ["green", 2], ["yellow", 8]].forEach(function (b, i) {
    const x = 55 + 50 * i;
    bars += "<rect x='" + x + "' y='" + (170 - 13 * b[1]) + "' width='30' height='" + 13 * b[1] + "' fill='currentColor' fill-opacity='0.35'/>" + tx(x + 15, 185, b[0], "middle", 10);
  });
  const pt = function (deg, r) { const t = deg * Math.PI / 180; return (360 + r * Math.sin(t)).toFixed(1) + " " + (100 - r * Math.cos(t)).toFixed(1); };
  const sector = function (d1, d2, op) {
    return "<path d='M360 100 L" + pt(d1, 70) + " A70 70 0 " + (d2 - d1 > 180 ? 1 : 0) + " 1 " + pt(d2, 70) + " Z' fill='currentColor' fill-opacity='" + op + "'/>";
  };
  const Q18_CHARTS = SVG0(470, 200) + "<path d='M40 170 V30 M35 38 L40 28 L45 38 M40 170 H250'/>" + bars + tx(140, 16, "Boys", "middle", 13) +
    sector(0, 90, 0.45) + sector(90, 135, 0.8) + sector(135, 180, 0.1) + sector(180, 360, 0.2) +
    tx(360, 16, "Girls", "middle", 13) + tx(360, 26, "0°", "middle", 10) + tx(434, 104, "90°", "start", 10) + tx(412, 160, "135°", "start", 10) + tx(360, 184, "180°", "middle", 10) +
    tx(386, 72, "red", "middle", 11) + tx(396, 118, "blue", "middle", 11) + tx(372, 150, "green", "middle", 11) + tx(322, 104, "yellow", "middle", 11) + "</svg>";

  // Q19: the calculation as printed, with a fraction bar
  const Q19_FRAC = SVG0(200, 70) + tx(100, 26, "8.51 + 7.3", "middle", 16) + "<path d='M45 36 H155'/>" + tx(100, 58, "6.9 − 3.8", "middle", 16) + "</svg>";

  // Q22: shape A (3 cm by 5 cm rectangle with a triangle on top, 11 cm tall) and parallelogram B (base 6 cm, height h cm)
  const Q22_SHAPES = SVG0(420, 190) +
    "<path d='M60 150 L96 150 L96 90 L78 18 L60 90 Z'/>" + tx(78, 112, "A", "middle", 14) +
    ARROW2(46, 18, 46, 150) + tx(40, 88, "11 cm", "end", 12) + ARROW2(108, 90, 108, 150) + tx(114, 124, "5 cm", "start", 12) +
    ARROW2(60, 164, 96, 164) + tx(78, 180, "3 cm", "middle", 12) +
    "<path d='M220 90 L292 90 L320 40 L248 40 Z'/>" + tx(270, 70, "B", "middle", 14) +
    ARROW2(220, 104, 292, 104) + tx(256, 120, "6 cm", "middle", 12) + ARROW2(334, 40, 334, 90) + tx(340, 70, "h cm", "start", 12, true) +
    tx(415, 180, "NOT TO SCALE", "end", 10) + "</svg>";

  // Q24: triangle ABC, AB extended to D; x° at A, y° at C, z° between BC and BD
  const Q24_TRI = SVG0(360, 190) +
    "<path d='M40 110 L140 30 L260 150 Z M260 150 L340 166'/>" +
    "<path d='M57.7 113.2 A18 18 0 0 0 54.1 98.8'/><path d='M126 41.2 A18 18 0 0 0 152.7 42.7'/><path d='M277.7 153.5 A18 18 0 0 0 247.3 137.3'/>" +
    tx(34, 116, "A", "end") + tx(140, 22, "C", "middle") + tx(258, 170, "B", "middle") + tx(344, 182, "D", "middle") +
    tx(76, 106, "x°", "middle", 13, true) + tx(140, 62, "y°", "middle", 13, true) + tx(280, 132, "z°", "middle", 13, true) + "</svg>";

  ex.parts.push({ id: "b", order: 2, title: T("Câu 13–24", "Questions 13–24"), questions: [
    { id: "Q13", topic: T("Phân số của một số", "A fraction of an amount"), items: [
      { id: "a", marks: 1, ask: T("Tính 3/8 của 27. Viết kết quả dưới dạng phân số (fraction), không dùng số thập phân.", "Work out 3/8 of 27. Give your answer as a fraction, not a decimal."),
        think: [T("'3/8 của 27' nghĩa là 3/8 × 27. Nhân 27 với tử số trước, giữ mẫu số.", "'3/8 of 27' means 3/8 × 27. Multiply 27 by the numerator and keep the denominator."),
          T("Kết quả lớn hơn 1: em có thể để phân số hoặc đổi ra hỗn số – nhưng KHÔNG đổi ra số thập phân.", "The result is more than 1: you may leave the fraction or change it to a mixed number – but NOT to a decimal.")],
        links: [L(7, 4, 1), L(7, 4, 3)], fields: [txt("3/8 × 27 =", "81/8", ["10 1/8", "10⅛"])],
        answer: A("3/8 × 27 = (3 × 27)/8 = 81/8 = 10 1/8", "3/8 × 27 = (3 × 27)/8 = 81/8 = 10 1/8",
          "Bài 7.4, ý 2 và 4: phân số nhân số nguyên – nhân với tử, giữ mẫu, rồi có thể đổi thành hỗn số (81 ÷ 8 = 10 dư 1). Mark scheme không nhận 10.125 vì đề yêu cầu phân số.",
          "Lesson 7.4, ideas 2 and 4: a fraction times a whole number – multiply the numerator, keep the denominator, then you may write a mixed number (81 ÷ 8 = 10 remainder 1). The mark scheme refuses 10.125 because a fraction was asked for.") },
    ] },
    { id: "Q14", topic: T("Làm tròn kết quả phép chia", "Rounding the results of divisions"),
      stim: [TXT("Năm phép chia: 56 ÷ 3   170 ÷ 9   113 ÷ 6   131 ÷ 7   93 ÷ 5", "Five calculations: 56 ÷ 3   170 ÷ 9   113 ÷ 6   131 ÷ 7   93 ÷ 5")],
      items: [
        { id: "a", marks: 1, ask: T("Hai phép chia nào cho CÙNG một kết quả khi làm tròn đến 1 chữ số thập phân (decimal place)?", "Which TWO calculations give the same answer when rounded to 1 decimal place?"),
          think: [T("Dùng máy tính cho từng phép chia, ghi ít nhất 3 chữ số sau dấu phẩy.", "Use the calculator for each one and write at least 3 digits after the point."),
            T("Làm tròn mỗi kết quả: nhìn chữ số thứ hai sau dấu phẩy để quyết định chữ số thứ nhất.", "Round each result: look at the second digit after the point to decide the first."),
            T("Các kết quả rất gần nhau – so sánh thật cẩn thận.", "They are all close to each other – compare them very carefully.")],
          links: [L(4, 3, 4), L(3, 2, 1)], fields: [mc("Hai phép chia / Two calculations", CALC_PAIRS, 2)],
          answer: A("56 ÷ 3 = 18.666… → 18.7 ; 170 ÷ 9 = 18.888… → 18.9 ; 113 ÷ 6 = 18.833… → 18.8 ; 131 ÷ 7 = 18.714… → 18.7 ; 93 ÷ 5 = 18.6. Vậy 56 ÷ 3 và 131 ÷ 7.",
            "56 ÷ 3 = 18.666… → 18.7 ; 170 ÷ 9 = 18.888… → 18.9 ; 113 ÷ 6 = 18.833… → 18.8 ; 131 ÷ 7 = 18.714… → 18.7 ; 93 ÷ 5 = 18.6. So 56 ÷ 3 and 131 ÷ 7.",
            "Bài 4.3, ý 5: làm tròn đến 1 chữ số thập phân thì chia đến chữ số thứ hai rồi làm tròn. Bài 3.2, ý 2: chữ số kế tiếp ≥ 5 thì tăng lên. Phải đánh dấu đúng hai phép chia, không thêm.",
            "Lesson 4.3, idea 5: to round to 1 decimal place, divide to the 2nd decimal place and round. Lesson 3.2, idea 2: if the next digit is 5 or more, round up. Tick exactly the two right ones, no extra.") },
      ] },
    { id: "Q15", topic: T("Hình khai triển của tứ diện đều", "The net of a regular tetrahedron"),
      stim: [TXT("Một tứ diện đều (regular tetrahedron) có mọi cạnh dài 5 cm.", "A regular tetrahedron has edges of length 5 cm."),
        SVG(Q15_TETRA, "Hình phác tứ diện đều, cạnh 5 cm (không đúng tỉ lệ)", "Sketch of the regular tetrahedron, edge 5 cm (not to scale)")],
      items: [
        { id: "a", marks: 2, ask: T("Dùng thước kẻ và compa (compasses) vẽ chính xác hình khai triển (net) của nó.", "Use a ruler and a pair of compasses to draw its net accurately."),
          think: [T("Tứ diện có mấy mặt? Mỗi mặt là hình gì, cạnh dài bao nhiêu?", "How many faces does a tetrahedron have? What shape is each face, and how long are its sides?"),
            T("Dựng một tam giác biết ba cạnh: kẻ một cạnh 5 cm, mở compa 5 cm, quay cung từ hai đầu; giao hai cung là đỉnh thứ ba.", "Construct a triangle from three sides: draw one 5 cm side, open the compasses to 5 cm, draw arcs from both ends; where they cross is the third corner."),
            T("Gắn các mặt còn lại vào các cạnh sao cho khi gấp lại chúng khép kín. Giữ lại các cung dựng hình.", "Attach the other faces to edges so that they close up when folded. Keep your construction arcs.")],
          links: [L(5, 3, 2), L(15, 4, 0), L(8, 3, 4)],
          scheme: [P("Hình khai triển gồm 4 tam giác đều xếp đúng chỗ (ví dụ một tam giác ở giữa và ba tam giác gắn vào ba cạnh của nó)", "The net has 4 equilateral triangles in a correct arrangement (e.g. one in the middle with one on each of its sides)",
            ["four", "bốn", "equilateral", "tam giác đều", "triangles", "tam giác"]),
            P("Vẽ chính xác: mọi cạnh 5 cm (± 2 mm), mọi góc 60° (± 2°), dựng bằng compa", "Drawn accurately: every edge 5 cm (± 2 mm), every angle 60° (± 2°), constructed with compasses",
              ["5 cm", "60", "compass", "compa", "arc", "cung", "accurate", "chính xác"])],
          answer: A("Tứ diện đều có 4 mặt là tam giác đều cạnh 5 cm. Vẽ một tam giác đều 5 cm bằng thước và compa (cung 5 cm từ hai đầu một cạnh). Trên mỗi cạnh của nó dựng thêm một tam giác đều 5 cm ra phía ngoài: được một tam giác lớn cạnh 10 cm chia thành 4 tam giác nhỏ.",
            "A regular tetrahedron has 4 faces, each an equilateral triangle with 5 cm sides. Construct one 5 cm equilateral triangle with ruler and compasses (5 cm arcs from both ends of a side). On each of its sides construct another 5 cm equilateral triangle outwards: you get a big 10 cm triangle split into 4 small ones.",
            "Bài 5.3, ý 3: dựng tam giác biết ba cạnh (SSS) bằng compa. Bài 15.4, ý 1: hình khai triển (net) gồm mọi mặt của hình khối. Bài 8.3, ý 5: chóp đáy tam giác có 3 + 1 = 4 mặt. Mark scheme: 2 điểm khi chính xác (± 2 mm, ± 2°); 1 điểm nếu 4 tam giác đúng vị trí nhưng vẽ chưa chính xác.",
            "Lesson 5.3, idea 3: construct a triangle from three sides (SSS) with compasses. Lesson 15.4, idea 1: a net shows every face of the solid. Lesson 8.3, idea 5: a triangle-based pyramid has 3 + 1 = 4 faces. Mark scheme: 2 marks if accurate (± 2 mm, ± 2°); 1 mark for 4 correctly placed triangles drawn inaccurately.") },
      ] },
    { id: "Q16", topic: T("Giảm giá trị theo phần trăm mỗi năm", "Losing a percentage of value each year"),
      stim: [TXT("Một chiếc ô tô mới giá $14 000. Mỗi năm nó mất 18% giá trị (một tỉ lệ phần trăm – percentage – của giá trị lúc đầu năm đó).",
        "A new car costs $14 000. Every year it loses 18% of its value (a percentage of what it is worth at the start of that year).")],
      items: [
        { id: "a", marks: 2, ask: T("Sau 2 năm chiếc xe còn giá bao nhiêu?", "How much is the car worth after 2 years?"),
          think: [T("Mất 18% thì còn lại bao nhiêu phần trăm? Viết thành hệ số nhân dạng số thập phân.", "Losing 18% leaves what percentage? Write it as a decimal multiplier."),
            T("Năm thứ hai mất 18% của giá trị SAU năm thứ nhất, không phải của $14 000. Vậy phải nhân hệ số mấy lần?", "In year two it loses 18% of the value AFTER year one, not of $14 000. So how many times do you multiply by the multiplier?"),
            T("Cẩn thận: mất 2 × 18% = 36% của $14 000 là cách SAI.", "Careful: taking 2 × 18% = 36% off $14 000 is WRONG.")],
          links: [L(10, 2, 1), L(10, 2, 4), L(10, 1, 3)], fields: [num("$", 9413.6, 0.6, "$")],
          answer: A("Hệ số nhân 1 − 0,18 = 0,82. Sau 1 năm: 14 000 × 0,82 = $11 480. Sau 2 năm: 11 480 × 0,82 = 9413.6 → $9413.60 (hay 14 000 × 0,82² ).",
            "Multiplier 1 − 0.18 = 0.82. After 1 year: 14 000 × 0.82 = $11 480. After 2 years: 11 480 × 0.82 = 9413.6 → $9413.60 (or 14 000 × 0.82²).",
            "Bài 10.2, ý 2: giảm p% là nhân với (1 − p/100). Ý 5: nhiều lần thay đổi liên tiếp thì nhân các hệ số. Mark scheme: nhận mọi giá trị từ 9413 đến 9414; 1 điểm cho $11 480 hoặc 14 000 × 0,82 × 0,82.",
            "Lesson 10.2, idea 2: a p% decrease is × (1 − p/100). Idea 5: for changes one after another, multiply the multipliers. Mark scheme: any value from 9413 to 9414; 1 mark for $11 480 or 14 000 × 0.82 × 0.82.") },
      ] },
    { id: "Q17", topic: T("So sánh hai phân số", "Comparing two fractions"),
      stim: [TXT("Sally nói: 3/4 < 2/3", "Sally says: 3/4 < 2/3")],
      items: [
        { id: "a", marks: 1, ask: T("Giải thích vì sao Sally sai.", "Explain why Sally is wrong."),
          think: [T("Hai phân số có mẫu khác nhau. Mẫu chung nhỏ nhất của 4 và 3 là bao nhiêu?", "The fractions have different denominators. What is the lowest common denominator of 4 and 3?"),
            T("Hoặc đổi cả hai ra số thập phân rồi so.", "Or change both to decimals and compare."),
            T("Lời giải thích phải có hai con số so sánh được, không chỉ nói 'vì 3/4 lớn hơn'.", "Your explanation needs two numbers that can be compared, not just 'because 3/4 is bigger'.")],
          links: [L(7, 2, 0), L(7, 2, 3)],
          scheme: [P("Đưa về cùng mẫu hoặc số thập phân: 3/4 = 9/12 > 8/12 = 2/3 (hay 0,75 > 0,666…), nên 3/4 lớn hơn", "Uses a common denominator or decimals: 3/4 = 9/12 > 8/12 = 2/3 (or 0.75 > 0.666…), so 3/4 is bigger",
            ["9/12", "8/12", "0.75", "0,75", "0.666", "0,666", "0.67", "12"])],
          answer: A("3/4 = 9/12 và 2/3 = 8/12. Vì 9/12 > 8/12 nên 3/4 > 2/3 (hay 0,75 > 0,666…). Sally sai.",
            "3/4 = 9/12 and 2/3 = 8/12. As 9/12 > 8/12, 3/4 > 2/3 (or 0.75 > 0.666…). Sally is wrong.",
            "Bài 7.2, ý 1: so sánh phân số bằng cách quy đồng mẫu hoặc đổi ra số thập phân. Ý 4: cùng mẫu thì tử lớn hơn là phân số lớn hơn.",
            "Lesson 7.2, idea 1: compare fractions with a common denominator or as decimals. Idea 4: with the same denominator, the bigger numerator is the bigger fraction.") },
      ] },
    { id: "Q18", topic: T("So sánh biểu đồ cột và biểu đồ tròn", "Comparing a bar chart and a pie chart"),
      stim: [TXT("Một số học sinh chọn màu yêu thích trong bốn màu đỏ (red), xanh dương (blue), xanh lá (green) và vàng (yellow). Biểu đồ cột (bar chart) cho kết quả của nam (boys), biểu đồ tròn (pie chart) cho kết quả của nữ (girls). Số nam và số nữ chọn màu xanh lá bằng nhau.",
        "Some students chose their favourite colour from red, blue, green and yellow. The bar chart shows the boys' results and the pie chart shows the girls' results. The same number of boys and girls chose green."),
        SVG(Q18_CHARTS, "Nam (cột): đỏ 6, xanh dương 4, xanh lá 2, vàng 8. Nữ (tròn): đỏ từ 0° đến 90°, xanh dương 90°–135°, xanh lá 135°–180°, vàng 180°–360°.",
          "Boys (bars): red 6, blue 4, green 2, yellow 8. Girls (pie): red from 0° to 90°, blue 90°–135°, green 135°–180°, yellow 180°–360°.")],
      items: [
        { id: "a", marks: 1, ask: T("Có tất cả bao nhiêu bạn nữ được hỏi?", "How many girls were asked altogether?"),
          think: [T("Đọc số nam chọn xanh lá trên biểu đồ cột – số nữ chọn xanh lá cũng bằng đó.", "Read how many boys chose green on the bar chart – the same number of girls chose green."),
            T("Hình quạt xanh lá của nữ có góc bao nhiêu độ? Góc đó là phần mấy của 360°?", "How many degrees is the girls' green sector? What fraction of 360° is that?")],
          links: [L(16, 4, 2), L(16, 1, 0)], fields: [num("girls / bạn nữ", 16)],
          answer: A("Nam chọn xanh lá: 2, nên nữ chọn xanh lá cũng 2. Góc xanh lá = 180° − 135° = 45° = 1/8 của 360°. Tổng số nữ = 2 × 8 = 16 bạn.",
            "Boys choosing green: 2, so 2 girls chose green. Green angle = 180° − 135° = 45° = 1/8 of 360°. Total girls = 2 × 8 = 16 girls.",
            "Bài 16.4, ý 3: số lượng = (góc ÷ 360°) × tổng; ở đây biết số lượng và góc nên tổng = 2 ÷ (45/360). Bài 16.1, ý 1: chiều cao cột là tần số.",
            "Lesson 16.4, idea 3: amount = (angle ÷ 360°) × total; here the amount and angle are known, so total = 2 ÷ (45/360). Lesson 16.1, idea 1: the bar height is the frequency.") },
        { id: "b", marks: 2, ask: T("Victor nói màu vàng được nam và nữ yêu thích NHƯ NHAU. Giải thích vì sao Victor sai.", "Victor says yellow is EQUALLY POPULAR with boys and girls. Explain why Victor is wrong."),
          think: [T("Có bao nhiêu bạn nam tất cả? Bao nhiêu bạn nam chọn vàng? Đó là phần nào của số nam?", "How many boys are there in total? How many chose yellow? What fraction of the boys is that?"),
            T("Màu vàng chiếm phần nào của biểu đồ tròn của nữ?", "What fraction of the girls' pie chart is yellow?"),
            T("'Yêu thích như nhau' nên so sánh TỈ LỆ (phân số của mỗi nhóm), vì hai nhóm có số người khác nhau.", "'Equally popular' should compare PROPORTIONS (fractions of each group), because the two groups are different sizes.")],
          links: [L(16, 4, 4), L(16, 4, 3), L(7, 2, 0)],
          scheme: [P("Tìm được tỉ lệ nam chọn vàng: 8 trên 20 (8/20 = 0,4)", "Finds the boys' proportion for yellow: 8 out of 20 (8/20 = 0.4)", ["8/20", "20", "0.4", "0,4", "40%", "2/5"]),
            P("So sánh với nữ: vàng là 1/2 số nữ, 8/20 < 1/2, nên vàng được nữ thích hơn (hoặc: số người chọn vàng bằng nhau nhưng nam đông hơn nữ)", "Compares with the girls: yellow is 1/2 of the girls, 8/20 < 1/2, so yellow is more popular with girls (or: the same number chose yellow but there are more boys than girls)",
              ["1/2", "half", "một nửa", "more popular", "thích hơn", "more boys", "nhiều nam", "less than", "nhỏ hơn"])],
          answer: A("Nam: 6 + 4 + 2 + 8 = 20 bạn, 8 bạn chọn vàng → 8/20 = 2/5 = 0,4. Nữ: vàng chiếm 180° = 1/2 biểu đồ (8 trên tổng số nữ). 8/20 < 1/2, nên màu vàng được nữ yêu thích hơn. (Số người chọn vàng bằng nhau là 8, nhưng nhóm nam đông hơn.)",
            "Boys: 6 + 4 + 2 + 8 = 20, and 8 chose yellow → 8/20 = 2/5 = 0.4. Girls: yellow is 180° = 1/2 of the chart (8 of all the girls). 8/20 < 1/2, so yellow is more popular with girls. (The same number, 8, chose yellow, but there are more boys.)",
            "Bài 16.4, ý 4–5: biểu đồ tròn cho tỉ lệ; cùng góc hay cùng số người mà tổng khác nhau thì phải so sánh bằng phân số của từng nhóm. Mark scheme: 1 điểm cho 8/20 hoặc 'vàng được nữ thích hơn'; chỉ ghi 1/2 không được điểm.",
            "Lesson 16.4, ideas 4–5: a pie chart shows proportions; when the totals differ, compare each group's fraction. Mark scheme: 1 mark for 8/20 or 'yellow more popular with girls'; 1/2 on its own earns nothing.") },
      ] },
    { id: "Q19", topic: T("Tính với máy tính", "Using a calculator"), stim: [SVG(Q19_FRAC, "Tổng 8.51 + 7.3 chia cho hiệu 6.9 − 3.8", "The sum 8.51 + 7.3 divided by the difference 6.9 − 3.8")],
      items: [
        { id: "a", marks: 1, ask: T("Tính giá trị của phân số trên. Chú ý thứ tự phép tính (order of operations).", "Work out the value of the fraction shown. Mind the order of operations."),
          think: [T("Gạch phân số hoạt động như hai dấu ngoặc: một quanh tử, một quanh mẫu.", "The fraction bar acts like two pairs of brackets: one round the top, one round the bottom."),
            T("Tính tử, tính mẫu, rồi mới chia – hoặc gõ ngoặc vào máy tính.", "Work out the top, then the bottom, then divide – or type the brackets into the calculator.")],
          links: [L(1, 2, 4), L(4, 4, 0)], fields: [num("=", 5.1)],
          answer: A("Tử: 8.51 + 7.3 = 15.81 ; mẫu: 6.9 − 3.8 = 3.1 ; 15.81 ÷ 3.1 = 5.1", "Top: 8.51 + 7.3 = 15.81 ; bottom: 6.9 − 3.8 = 3.1 ; 15.81 ÷ 3.1 = 5.1",
            "Bài 1.2, ý 5 và bài 4.4, ý 1: làm trong ngoặc trước; gạch phân số nhóm tử và mẫu như dấu ngoặc. Gõ 8.51 + 7.3 ÷ 6.9 − 3.8 không có ngoặc sẽ sai.",
            "Lesson 1.2, idea 5 and lesson 4.4, idea 1: brackets first; the fraction bar groups the top and the bottom like brackets. Typing 8.51 + 7.3 ÷ 6.9 − 3.8 without brackets is wrong.") },
      ] },
    { id: "Q20", topic: T("Số hạng đồng dạng còn thiếu", "Missing like terms"), items: [
      { id: "a", marks: 1, ask: T("Điền số hạng vào hai ô cho đúng: 5a − [ô 1] + [ô 2] − 4b = 2a − 2b", "Write terms in the two boxes to make it correct: 5a − [box 1] + [box 2] − 4b = 2a − 2b"),
        think: [T("Gộp các số hạng đồng dạng (like terms): các số hạng chứa a phải cho 2a, các số hạng chứa b phải cho −2b.", "Collect like terms: the a terms must make 2a and the b terms must make −2b."),
          T("5a trừ đi bao nhiêu a thì còn 2a? −4b cộng thêm bao nhiêu b thì thành −2b?", "5a minus how many a leaves 2a? −4b plus how many b makes −2b?")],
        links: [L(2, 3, 4), L(2, 1, 0)], fields: [txt("Ô 1 / Box 1", "3a"), txt("Ô 2 / Box 2", "2b", ["+2b"])],
        answer: A("5a − 3a + 2b − 4b = 2a − 2b: ô 1 là 3a (5a − 3a = 2a), ô 2 là 2b (2b − 4b = −2b).", "5a − 3a + 2b − 4b = 2a − 2b: box 1 is 3a (5a − 3a = 2a), box 2 is 2b (2b − 4b = −2b).",
          "Bài 2.3, ý 5: gộp số hạng đồng dạng (cùng chữ). Bài 2.1, ý 1: 3a và 2b là các số hạng. Cả hai ô đúng mới được điểm.",
          "Lesson 2.3, idea 5: collect like terms (same letter). Lesson 2.1, idea 1: 3a and 2b are terms. Both boxes must be right for the mark.") },
      { id: "b", marks: 1, ask: T("Điền số hạng vào hai ô cho đúng: [ô 1] − 4y + 7x − 3y = 10x − [ô 2]", "Write terms in the two boxes to make it correct: [box 1] − 4y + 7x − 3y = 10x − [box 2]"),
        think: [T("Số hạng chứa x: ô 1 + 7x phải bằng 10x.", "The x terms: box 1 + 7x must equal 10x."),
          T("Số hạng chứa y: −4y − 3y gộp lại là bao nhiêu? Vế phải đã có sẵn dấu trừ trước ô 2.", "The y terms: what is −4y − 3y? The right side already has a minus sign before box 2.")],
        links: [L(2, 3, 4)], fields: [txt("Ô 1 / Box 1", "3x", ["+3x"]), txt("Ô 2 / Box 2", "7y")],
        answer: A("3x − 4y + 7x − 3y = 10x − 7y: ô 1 là 3x (3x + 7x = 10x), ô 2 là 7y (−4y − 3y = −7y).", "3x − 4y + 7x − 3y = 10x − 7y: box 1 is 3x (3x + 7x = 10x), box 2 is 7y (−4y − 3y = −7y).",
          "Bài 2.3, ý 5: gộp số hạng đồng dạng; chú ý dấu trừ đứng trước mỗi số hạng đi cùng số hạng đó.",
          "Lesson 2.3, idea 5: collect like terms; the minus sign in front of a term belongs to that term.") },
    ] },
    { id: "Q21", topic: T("Phân số nào là số thập phân vô hạn tuần hoàn?", "Which fractions are recurring decimals?"), items: [
      { id: "a", marks: 1, ask: T("Với mỗi phân số: nó có bằng một số thập phân vô hạn tuần hoàn (recurring decimal) không? (Đề yêu cầu đánh dấu TẤT CẢ các phân số như vậy.)", "For each fraction: is it equal to a recurring decimal? (The paper asks you to tick EVERY such fraction.)"),
        think: [T("Chia tử cho mẫu bằng máy tính: phép chia có dừng lại không?", "Divide the numerator by the denominator on the calculator: does the division stop?"),
          T("Hoặc nhìn mẫu số (sau khi rút gọn): chỉ có thừa số 2 và 5 thì phép chia dừng; có thừa số khác thì lặp lại.", "Or look at the denominator (in simplest form): only factors 2 and 5 means it stops; any other prime factor means it recurs.")],
        links: [L(7, 1, 1), L(7, 1, 3)],
        fields: [mc("2/9", YN, 0), mc("5/8", YN, 1), mc("4/11", YN, 0), mc("7/20", YN, 1), mc("14/33", YN, 0)],
        answer: A("2/9 = 0.222… (có) ; 5/8 = 0.625 (không) ; 4/11 = 0.3636… (có) ; 7/20 = 0.35 (không) ; 14/33 = 0.4242… (có).",
          "2/9 = 0.222… (yes) ; 5/8 = 0.625 (no) ; 4/11 = 0.3636… (yes) ; 7/20 = 0.35 (no) ; 14/33 = 0.4242… (yes).",
          "Bài 7.1, ý 2: phép chia không dừng mà lặp lại là số thập phân vô hạn tuần hoàn. Ý 4: mẫu 9, 11, 33 có thừa số 3 hoặc 11; mẫu 8 = 2³ và 20 = 2² × 5 thì dừng. Cả ba phân số đúng, không đánh thêm.",
          "Lesson 7.1, idea 2: a division that never stops but repeats is a recurring decimal. Idea 4: denominators 9, 11, 33 have a factor 3 or 11; 8 = 2³ and 20 = 2² × 5 terminate. All three right, with no extra ticks.") },
    ] },
    { id: "Q22", topic: T("Diện tích hình ghép và hình bình hành", "Area of a compound shape and a parallelogram"),
      stim: [TXT("Hình A gồm một hình chữ nhật rộng 3 cm, cao 5 cm và một tam giác đặt trên; cả hình cao 11 cm. B là hình bình hành (parallelogram) có đáy 6 cm, chiều cao h cm.",
        "Shape A is a rectangle 3 cm wide and 5 cm tall with a triangle on top; the whole shape is 11 cm tall. B is a parallelogram with base 6 cm and height h cm."),
        SVG(Q22_SHAPES, "Hình A: chữ nhật 3 cm × 5 cm, đỉnh tam giác cao tổng cộng 11 cm. Hình B: đáy 6 cm, cao h cm (không đúng tỉ lệ).",
          "Shape A: a 3 cm by 5 cm rectangle with a triangle on top, 11 cm tall in all. Shape B: base 6 cm, height h cm (not to scale).")],
      items: [
        { id: "a", marks: 1, ask: T("Tính diện tích (area) hình A.", "Work out the area of shape A."),
          think: [T("Chia hình A thành hình chữ nhật và tam giác. Tam giác cao bao nhiêu? (Lấy cả chiều cao trừ phần chữ nhật.)", "Split A into the rectangle and the triangle. How tall is the triangle? (Take the rectangle's height from the whole height.)"),
            T("Diện tích tam giác = ½ × đáy × chiều cao – đừng quên ½.", "Triangle area = ½ × base × height – do not forget the ½.")],
          links: [L(15, 3, 2), L(7, 4, 4)], fields: [num("cm²", 24, 0, "cm²")],
          answer: A("Chữ nhật: 3 × 5 = 15 cm². Tam giác: cao 11 − 5 = 6 cm, diện tích ½ × 3 × 6 = 9 cm². Hình A: 15 + 9 = 24 cm².",
            "Rectangle: 3 × 5 = 15 cm². Triangle: height 11 − 5 = 6 cm, area ½ × 3 × 6 = 9 cm². Shape A: 15 + 9 = 24 cm².",
            "Bài 7.4, ý 5: diện tích hình chữ nhật = dài × rộng. Bài 15.3, ý 3: diện tích tam giác = ½ × đáy × chiều cao. Hình ghép: cộng diện tích các phần.",
            "Lesson 7.4, idea 5: rectangle area = length × width. Lesson 15.3, idea 3: triangle area = ½ × base × height. For a compound shape add the parts.") },
        { id: "b", marks: 1, ask: T("Hình bình hành B có cùng diện tích với hình A. Tìm chiều cao h của B.", "Parallelogram B has the same area as shape A. Work out its height h."),
          think: [T("Diện tích hình bình hành = đáy × chiều cao. Em biết diện tích và đáy.", "Area of a parallelogram = base × height. You know the area and the base."),
            T("Dùng phép tính ngược: chiều cao = diện tích ÷ đáy.", "Use the inverse: height = area ÷ base.")],
          links: [L(15, 2, 0), L(15, 2, 4)], fields: [num("h =", 4, 0, "cm")],
          answer: A("Diện tích B = diện tích A = 24 cm². 6 × h = 24 nên h = 24 ÷ 6 = 4 cm.", "Area of B = area of A = 24 cm². 6 × h = 24, so h = 24 ÷ 6 = 4 cm.",
            "Bài 15.2, ý 1: diện tích hình bình hành = đáy × chiều cao vuông góc. Ý 5: biết diện tích thì dùng phép tính ngược để tìm chiều cao. Mark scheme tính theo kết quả (a) ÷ 6.",
            "Lesson 15.2, idea 1: parallelogram area = base × perpendicular height. Idea 5: knowing the area, use the inverse to find the height. The mark scheme follows through from (a) ÷ 6.") },
      ] },
    { id: "Q23", topic: T("Loại nào lợi hơn?", "Which is better value?"),
      stim: [TXT("Nước ngọt được bán theo lon và chai. Một lon 330 ml giá 55 xu. Một chai 500 ml giá 85 xu.", "Cola is sold in cans and bottles. A 330 ml can costs 55 cents. A 500 ml bottle costs 85 cents.")],
      items: [
        { id: "a", marks: 2, ask: T("Mua lon hay chai lợi hơn (better value)? Giải thích.", "Which is better value, the can or the bottle? Explain your answer."),
          think: [T("Hai loại có lượng khác nhau nên không so giá trực tiếp được. Đưa về cùng một đơn vị: giá cho 1 ml, hoặc số ml mua được với cùng số tiền.", "The amounts differ, so you cannot compare the prices directly. Bring both to one unit: the price of 1 ml, or how many ml the same money buys."),
            T("Tính cùng một phép cho cả hai, viết ra HAI con số rồi so.", "Do the same calculation for both, write down BOTH figures, then compare."),
            T("Giá cho 1 ml thấp hơn thì lợi hơn; mua được nhiều ml hơn thì lợi hơn.", "A lower price per ml is better value; more ml for the money is better value.")],
          links: [X(12, 3), L(12, 3, 4)],
          scheme: [P("Tính hai con số so sánh được: 55 ÷ 330 = 0,166… xu/ml và 85 ÷ 500 = 0,17 xu/ml (hoặc $1 mua được 600 ml lon và 588,2 ml chai)", "Works out two comparable figures: 55 ÷ 330 = 0.166… cents/ml and 85 ÷ 500 = 0.17 cents/ml (or $1 buys 600 ml of can and 588.2 ml of bottle)",
            ["0.166", "0,166", "0.167", "0,167", "0.17", "0,17", "600", "588", "per ml", "mỗi ml", "1 ml"]),
            P("Kết luận: lon lợi hơn (giá mỗi ml thấp hơn / mua được nhiều hơn)", "Concludes: the can is better value (lower price per ml / more for the money)", ["can", "lon", "cheaper", "rẻ hơn", "better", "lợi hơn"])],
          answer: A("Lon: 55 ÷ 330 = 0,1666… xu cho 1 ml. Chai: 85 ÷ 500 = 0,17 xu cho 1 ml. 0,1666… < 0,17 nên mua LON lợi hơn. (Hoặc: $1 mua được 330 × 100/55 = 600 ml lon nhưng chỉ 500 × 100/85 ≈ 588 ml chai.)",
            "Can: 55 ÷ 330 = 0.1666… cents for 1 ml. Bottle: 85 ÷ 500 = 0.17 cents for 1 ml. 0.1666… < 0.17, so the CAN is better value. (Or: $1 buys 330 × 100/55 = 600 ml of can but only 500 × 100/85 ≈ 588 ml of bottle.)",
            "Mở rộng 12.3: so sánh lợi hơn bằng giá cho một đơn vị (hoặc lượng cho cùng số tiền); phải viết hai con số. Bài 12.3, ý 5: so sánh hai tỉ lệ bằng cách đổi ra số thập phân. Mark scheme: 1 điểm cho 0,1666… hoặc 0,17 (hoặc 600 hay 588); chỉ ghi 'Lon' không giải thích thì 0 điểm.",
            "Going further 12.3: compare value with the price of one unit (or the amount for the same money); show both figures. Lesson 12.3, idea 5: compare two rates as decimals. Mark scheme: 1 mark for 0.1666… or 0.17 (or 600 or 588); 'Can' with no explanation earns nothing.") },
      ] },
    { id: "Q24", topic: T("Chứng minh tính chất góc ngoài", "Proving the exterior angle property"),
      stim: [TXT("Tam giác ABC có góc x° tại A và góc y° tại C. ABD là một đường thẳng (cạnh AB kéo dài qua B tới D). Góc z° là góc giữa BC và BD – một góc ngoài (exterior angle) của tam giác.",
        "Triangle ABC has angle x° at A and angle y° at C. ABD is a straight line (side AB is extended through B to D). Angle z° is between BC and BD – an exterior angle of the triangle."),
        SVG(Q24_TRI, "Tam giác ABC; AB kéo dài tới D; x° tại A, y° tại C, z° tại B (giữa BC và BD)", "Triangle ABC; AB extended to D; x° at A, y° at C, z° at B (between BC and BD)")],
      items: [
        { id: "a", marks: 2, ask: T("Chứng minh rằng z° = x° + y°.", "Prove that z° = x° + y°."),
          think: [T("Gọi góc trong tại B là góc ABC. Ba góc trong của tam giác cộng lại bằng bao nhiêu?", "Call the inside angle at B angle ABC. What do the three angles of the triangle add up to?"),
            T("Góc ABC và z° nằm cạnh nhau trên đường thẳng ABD. Chúng cộng lại bằng bao nhiêu?", "Angle ABC and z° sit next to each other on the straight line ABD. What do they add up to?"),
            T("Hai tổng đều bằng cùng một số – so sánh chúng rồi bỏ góc ABC ở hai vế. Chỉ nêu tên tính chất thôi thì không đủ.", "Both sums equal the same number – compare them and take angle ABC from both sides. Just naming the property is not enough.")],
          links: [L(5, 2, 3), L(5, 2, 1), L(5, 1, 4)],
          scheme: [P("Nêu: x + y + góc ABC = 180° (tổng ba góc trong tam giác) và z + góc ABC = 180° (hai góc kề bù trên đường thẳng)", "States x + y + angle ABC = 180° (angles in a triangle) and z + angle ABC = 180° (angles on a straight line)",
            ["180", "triangle", "tam giác", "straight line", "đường thẳng", "kề bù", "abc"]),
            P("Suy ra x + y + góc ABC = z + góc ABC, nên z = x + y", "Concludes x + y + angle ABC = z + angle ABC, so z = x + y", ["x + y = z", "z = x + y", "so", "nên", "therefore", "suy ra"])],
          answer: A("Trong tam giác ABC: x + y + ∠ABC = 180° (tổng ba góc trong). Trên đường thẳng ABD: z + ∠ABC = 180° (kề bù). Vậy x + y + ∠ABC = z + ∠ABC, bỏ ∠ABC ở hai vế: z = x + y.",
            "In triangle ABC: x + y + ∠ABC = 180° (angles in a triangle). On the straight line ABD: z + ∠ABC = 180° (angles on a straight line). So x + y + ∠ABC = z + ∠ABC; taking ∠ABC from both sides: z = x + y.",
            "Bài 5.2, ý 4: chứng minh d = a + b từ a + b + c = 180° và c + d = 180°. Ý 2: góc ngoài + góc trong kề = 180°. Bài 5.1, ý 5: mỗi bước có lý do. Mark scheme: mỗi ý 1 điểm; chỉ viết 'góc ngoài bằng tổng hai góc trong không kề' thì không được điểm.",
            "Lesson 5.2, idea 4: prove d = a + b from a + b + c = 180° and c + d = 180°. Idea 2: exterior angle + adjacent interior angle = 180°. Lesson 5.1, idea 5: give a reason for each step. Mark scheme: 1 mark for each element; 'exterior angle = sum of interior opposite angles' on its own earns nothing.") },
      ] },
  ] });
})();

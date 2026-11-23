// 📝 Cambridge Lower Secondary Progression Test, Mathematics Stage 8, Paper 1 (UCLES 2023, 3142_01, 50 marks, 1 hour,
// no calculator). Real past paper: docs/exams/math8/stage8_2023_p1_qp.pdf + stage8_2023_p1_ms.pdf. Format: EXAM_GUIDE.md.
// This file: questions 1–14 (part "a"). Questions 15–27 live in pt8-2023-p1-b.js. Key terms: glossary-pt8-2023-p1.js.
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, n, idea) { return { unit: unit, sec: unit + "." + n, idea: idea }; };
  const X = function (unit, n) { return { unit: unit, sec: unit + "." + n, focus: "extend" }; };
  const mc = function (label, choices, answer) { return { type: "mc", label: label, choices: choices, answer: answer }; };
  const num = function (label, answer, tol, unit) { return { type: "num", label: label, answer: answer, tol: tol || 0, unit: unit || "" }; };
  const txt = function (label, answer, accept) { return { type: "text", label: label, answer: answer, accept: accept || [] }; };
  const A = function (tVi, tEn, wVi, wEn) { return { text: T(tVi, tEn), why: T(wVi, wEn) }; };
  const P = function (vi, en, kw) { return { pt: T(vi, en), kw: kw }; };
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const SVG = function (svg, vi, en) { return { type: "svg", svg: svg, caption: T(vi, en) }; };

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "pt8-2023-p1"; });
  if (!ex) { ex = { id: "pt8-2023-p1", book: "8", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Progression Test Toán Stage 8 – Paper 1 (đề thật 2023)", "Progression Test Maths Stage 8 – Paper 1 (real paper, 2023)");
  ex.note = T("Đề thật của Cambridge: 27 câu, 50 điểm, 1 giờ, không dùng máy tính. Cần dụng cụ hình học (giấy can không bắt buộc).",
    "A real Cambridge paper: 27 questions, 50 marks, 1 hour, no calculator. You need geometrical instruments (tracing paper optional).");

  // ---- Redrawn figures (line drawings in currentColor so they follow the theme) ----
  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size, italic) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + (italic ? " font-style='italic'" : "") + ">" + s + "</text>";
  };
  const NTS = function (x, y) { return tx(x, y, "NOT TO", "end", 11) + tx(x, y + 15, "SCALE", "end", 11); };

  // Q8: four fair spinners. bounds = sector edges (degrees, anticlockwise from east); letters at [angle, letter].
  const Q8_SPIN = (function () {
    const r = 38;
    const pt = function (cx, a, rr) { return [Math.round((cx + rr * Math.cos(a * Math.PI / 180)) * 10) / 10, Math.round((50 - rr * Math.sin(a * Math.PI / 180)) * 10) / 10]; };
    const one = function (cx, bounds, letters, n) {
      let s = "<circle cx='" + cx + "' cy='50' r='" + r + "'/>";
      bounds.forEach(function (a) { const p = pt(cx, a, r); s += "<path d='M" + cx + " 50 L" + p[0] + " " + p[1] + "'/>"; });
      letters.forEach(function (l) { const p = pt(cx, l[0], 23); s += tx(p[0], p[1] + 5, l[1], "middle", 12); });
      return s + tx(cx, 108, "Spinner " + n, "middle", 11);
    };
    return SVG0(360, 115) +
      one(45, [90, 0, 270, 180], [[135, "R"], [45, "S"], [315, "V"], [225, "T"]], 1) +
      one(135, [180, 60, 300], [[120, "R"], [0, "S"], [240, "T"]], 2) +
      one(225, [95, 350, 235], [[42, "S"], [165, "R"], [292, "R"]], 3) +
      one(315, [180, 100, 45, 345, 250], [[140, "R"], [72, "S"], [15, "T"], [297, "V"], [215, "T"]], 4) + "</svg>";
  })();

  // Q11: two parallel lines (arrows) crossed by two straight lines; x and 42° at one crossing line, y and 33° at the other
  const Q11_LINES = SVG0(440, 330) +
    "<path d='M55 44 L397 148 M18 200 L362 304.6 M58 280 L333 51 M135 20 L340 315'/>" +
    "<path d='M292 121.4 L301.2 118.9 L295 111.8 M180.9 254.8 L190 252.3 L183.8 245.2'/>" +
    "<path d='M247.9 121.9 A22 22 0 0 1 243.7 101.4'/>" + tx(229.5, 120, "x°", "middle", 13, true) +
    "<path d='M134.6 216.2 A22 22 0 0 1 138.7 236.7'/>" + tx(156, 228, "42°", "middle", 12) +
    "<path d='M165 63.2 A22 22 0 0 0 156.5 74.9'/>" + tx(148.5, 64, "y°", "middle", 13, true) +
    "<path d='M312.4 275.3 A22 22 0 0 0 303.9 286.9'/>" + tx(293, 277, "33°", "middle", 12) +
    NTS(430, 200) + "</svg>";

  // Q12: 3 × 3 grid, empty cells to fill
  const Q12_GRID = (function () {
    const cells = [["", "", "−12"], ["−8", "−1", "6"], ["", "−16", ""]];
    let s = SVG0(200, 170);
    cells.forEach(function (row, r) {
      row.forEach(function (v, c) {
        s += "<rect x='" + (25 + c * 50) + "' y='" + (10 + r * 50) + "' width='50' height='50'/>" + (v ? tx(50 + c * 50, 41 + r * 50, v, "middle", 14) : "");
      });
    });
    return s + "</svg>";
  })();

  // Q14: triangle with angle 65° at the top left, x° at the top right, exterior angle 120° at the bottom
  const Q14_TRI = SVG0(330, 230) +
    "<path d='M48 28 L198 15 L98 155 Z M98 155 L48 222'/>" +
    "<path d='M69.9 26.1 A22 22 0 0 1 56.1 48.5'/>" + tx(68, 44, "65°", "middle", 12) +
    "<path d='M174.1 17.1 A24 24 0 0 0 184.1 34.5'/>" + tx(180, 30, "x°", "middle", 12, true) +
    "<path d='M89.2 132.7 A24 24 0 0 0 83.6 174.2'/>" + tx(70, 158, "120°", "middle", 12) +
    NTS(320, 40) + "</svg>";

  const FEE = [T("Công thức", "Formula"), T("Phương trình", "Equation"), T("Biểu thức", "Expression")];
  const REASON = [T("góc so le trong", "alternate angles"), T("góc đồng vị", "corresponding angles"), T("góc đối đỉnh", "vertically opposite angles"), T("góc trong cùng phía", "co-interior angles")];

  ex.parts.push({ id: "a", order: 1, title: T("Câu 1–14", "Questions 1–14"), questions: [
    { id: "Q1", topic: T("Điểm nằm trên một đường thẳng", "Points on a straight line"), items: [
      { id: "a", marks: 1, ask: T("Viết tọa độ của hai điểm bất kỳ nằm trên đường thẳng y = x + 4.", "Write down the coordinates of any two points that lie on the line y = x + 4."),
        think: [T("Chọn một giá trị x bất kỳ, thay vào y = x + 4 để tính y.", "Pick any value of x and substitute it into y = x + 4 to work out y."),
          T("Viết thành cặp (x, y) – x trước, y sau. Làm lại với một x khác.", "Write it as a pair (x, y) – x first, then y. Do it again with a different x.")],
        links: [L(11, 2, 3), L(11, 2, 0)],
        scheme: [P("Hai cặp tọa độ đúng dạng (k, k + 4): tung độ y lớn hơn hoành độ x đúng 4, ví dụ (0, 4) và (1, 5)",
          "Two coordinate pairs of the form (k, k + 4): the y-value is exactly 4 more than the x-value, e.g. (0, 4) and (1, 5)",
          ["(0, 4)", "(1, 5)", "(0,4)", "(1,5)", "(2, 6)", "(2,6)", "4 more", "hơn 4", "cộng 4", "add 4"])],
        answer: A("Ví dụ x = 0 → y = 4, được (0, 4); x = 1 → y = 5, được (1, 5). Cặp nào có y = x + 4 đều đúng, kể cả số âm hay phân số như (−4, 0).",
          "For example x = 0 → y = 4, giving (0, 4); x = 1 → y = 5, giving (1, 5). Any pair with y = x + 4 is right, even with negatives or fractions such as (−4, 0).",
          "Bài 11.2, ý 4: một điểm nằm trên đồ thị khi tọa độ của nó thỏa hàm số; ý 1: thay x vào để tính y. Mark scheme: hai cặp dạng (k, k + 4), k không cần là số nguyên.",
          "Lesson 11.2, idea 4: a point is on the graph when its coordinates fit the function; idea 1: substitute x to find y. Mark scheme: two pairs of the form (k, k + 4); k need not be an integer.") },
    ] },
    { id: "Q2", topic: T("Lũy thừa: số mũ 0 và chia cùng cơ số", "Indices: power 0 and dividing with the same base"), items: [
      { id: "a", marks: 2, ask: T("Điền số nguyên (integer) vào mỗi ô: 7⁰ = … ; 7²⁰ ÷ 7¹⁸ = …", "Write an integer in each box: 7⁰ = … ; 7²⁰ ÷ 7¹⁸ = …"),
        think: [T("Trong bảng lũy thừa của 7, đi sang trái một ô là chia cho 7. Từ 7¹ = 7 đi sang trái thì được gì?", "In a table of powers of 7, one step left means divide by 7. What do you get stepping left from 7¹ = 7?"),
          T("Chia hai lũy thừa cùng cơ số: làm gì với hai số mũ? Rồi nhớ viết kết quả thành một số nguyên, không để dạng lũy thừa.", "Dividing powers with the same base: what do you do with the indices? Then write the result as an ordinary whole number, not as a power.")],
        links: [L(1, 4, 1), L(1, 4, 2)], fields: [num("7⁰ =", 1), num("7²⁰ ÷ 7¹⁸ =", 49)],
        answer: A("7⁰ = 1 ; 7²⁰ ÷ 7¹⁸ = 7²⁰⁻¹⁸ = 7² = 49", "7⁰ = 1 ; 7²⁰ ÷ 7¹⁸ = 7²⁰⁻¹⁸ = 7² = 49",
          "Bài 1.4, ý 2: đi sang trái là chia cho cơ số nên 7⁰ = 7 ÷ 7 = 1; ý 3: chia cùng cơ số thì trừ số mũ. Mark scheme: 1 điểm mỗi ô; viết 7² mà không tính ra 49 thì không được điểm.",
          "Lesson 1.4, idea 2: one step left divides by the base, so 7⁰ = 7 ÷ 7 = 1; idea 3: same base divided – subtract the indices. Mark scheme: 1 mark each; 7² left as a power is not accepted.") },
    ] },
    { id: "Q3", topic: T("Căn bậc ba của số âm", "Cube root of a negative number"), items: [
      { id: "a", marks: 1, ask: T("Tính ∛(−1000).", "Work out ∛(−1000)."),
        think: [T("Căn bậc ba hỏi: số nào nhân với chính nó BA lần thì ra số dưới dấu căn?", "A cube root asks: which number multiplied by itself THREE times gives the number under the sign?"),
          T("Âm × âm × âm cho dấu gì? Vậy căn bậc ba của một số âm mang dấu gì?", "Negative × negative × negative gives which sign? So what sign does the cube root of a negative number have?")],
        links: [L(1, 3, 2), L(1, 2, 1)], fields: [txt("∛(−1000) =", "-10", ["−10"])],
        answer: A("(−10) × (−10) × (−10) = −1000, nên ∛(−1000) = −10", "(−10) × (−10) × (−10) = −1000, so ∛(−1000) = −10",
          "Bài 1.3, ý 3: mọi số, kể cả số âm, có đúng một căn bậc ba; ∛(−125) = −5 vì (−5)³ = −125. Ở đây 10³ = 1000 nên đáp số là số âm tương ứng.",
          "Lesson 1.3, idea 3: every number, negatives too, has exactly one cube root; ∛(−125) = −5 because (−5)³ = −125. Here 10³ = 1000, so the answer is the matching negative number.") },
    ] },
    { id: "Q4", topic: T("Công thức, phương trình hay biểu thức?", "Formula, equation or expression?"),
      stim: [TXT("Đề cho bốn dòng: 3x + 4 = 19 ; 10mp ; A = b × h ; y/4 = 20. Mỗi dòng phải được nối với một trong ba tên: Formula (công thức), Equation (phương trình), Expression (biểu thức).",
        "The paper gives four lines: 3x + 4 = 19 ; 10mp ; A = b × h ; y/4 = 20. Each must be joined to one of three names: Formula, Equation, Expression.")],
      items: [
        { id: "a", marks: 1, ask: T("Mỗi dòng là công thức, phương trình hay biểu thức?", "Is each line a formula, an equation or an expression?"),
          think: [T("Dòng nào KHÔNG có dấu bằng? Không có dấu bằng thì chỉ có thể là một loại.", "Which line has NO equals sign? Without an equals sign it can only be one kind."),
            T("Có dấu bằng: nếu giải ra được một giá trị cụ thể của ẩn thì là loại nào? Nếu là quy tắc nối nhiều đại lượng, đổi số thì đại lượng kia đổi theo, thì là loại nào?", "With an equals sign: if you can solve it to get one particular value, which kind is it? If it is a rule linking several quantities, where changing one changes another, which kind?")],
          links: [L(2, 5, 0), L(2, 2, 2), L(2, 1, 0)],
          fields: [mc("3x + 4 = 19", FEE, 1), mc("10mp", FEE, 2), mc("A = b × h", FEE, 0), mc("y/4 = 20", FEE, 1)],
          answer: A("3x + 4 = 19: phương trình (giải được x = 5). 10mp: biểu thức (không có dấu bằng). A = b × h: công thức (quy tắc tính A từ b và h). y/4 = 20: phương trình (y = 80).",
            "3x + 4 = 19: equation (it solves to x = 5). 10mp: expression (no equals sign). A = b × h: formula (a rule for A from b and h). y/4 = 20: equation (y = 80).",
            "Bài 2.5, ý 1: công thức và phương trình có dấu bằng, biểu thức thì không; phương trình có ẩn cần tìm. Bài 2.2, ý 3: công thức là quy tắc nối các đại lượng. Mark scheme: cả bốn đường nối đúng mới được 1 điểm.",
            "Lesson 2.5, idea 1: formulae and equations have an equals sign, expressions do not; an equation has an unknown to find. Lesson 2.2, idea 3: a formula is a rule linking quantities. Mark scheme: all four lines correct for the mark.") },
      ] },
    { id: "Q5", topic: T("Đổi dặm sang km", "Miles to kilometres"), items: [
      { id: "a", marks: 1, ask: T("Điền vào chỗ trống: 35 dặm (miles) bằng … km.", "Fill the gap: 35 miles is equal to … km."),
        think: [T("Nhớ cặp quy đổi của sách: 5 dặm ứng với bao nhiêu km?", "Recall the book's conversion pair: 5 miles is how many km?"),
          T("35 dặm gấp mấy lần 5 dặm? Số km phải LỚN hơn số dặm.", "How many lots of 5 miles are in 35 miles? The number of km must be BIGGER than the number of miles.")],
        links: [L(15, 1, 0), L(15, 1, 2)], fields: [num("km", 56, 0.35, "km")],
        answer: A("35 ÷ 5 = 7 ; 7 × 8 = 56 km (hay 35 × 1,6 = 56 km).", "35 ÷ 5 = 7 ; 7 × 8 = 56 km (or 35 × 1.6 = 56 km).",
          "Bài 15.1, ý 1 và ý 3: 5 dặm ≈ 8 km, nên dặm sang km thì nhân 1,6 (hay chia 5 rồi nhân 8). Mark scheme chấp nhận cả 56,3… (dùng hệ số chính xác hơn).",
          "Lesson 15.1, ideas 1 and 3: 5 miles ≈ 8 km, so miles to km is × 1.6 (or ÷ 5 then × 8). The mark scheme also accepts 56.3… (from a more accurate factor).") },
    ] },
    { id: "Q6", topic: T("Hệ số góc và tung độ gốc", "Gradient and y-intercept"), items: [
      { id: "a", marks: 1, ask: T("Viết gradient (hệ số góc) của đường thẳng y = 3x + 5.", "Write down the gradient of the line y = 3x + 5."),
        think: [T("So sánh với dạng y = mx + c: chữ nào là gradient?", "Compare with y = mx + c: which letter is the gradient?"),
          T("Gradient là số đứng trước x.", "The gradient is the number in front of x.")],
        links: [L(11, 3, 0), L(11, 3, 1)], fields: [num("gradient", 3)],
        answer: A("y = 3x + 5 có dạng y = mx + c với m = 3, nên gradient là 3.", "y = 3x + 5 is y = mx + c with m = 3, so the gradient is 3.",
          "Bài 11.3, ý 1–2: trong y = mx + c, m là gradient (x tăng 1 thì y tăng m).", "Lesson 11.3, ideas 1–2: in y = mx + c, m is the gradient (when x goes up 1, y goes up m).") },
      { id: "b", marks: 1, ask: T("Viết y-intercept (tung độ gốc) của đường thẳng y = 7 − 8x.", "Write down the y-intercept of the line y = 7 − 8x."),
        think: [T("Viết lại theo thứ tự y = mx + c: phần có x để trước. Số hạng nào KHÔNG chứa x?", "Rewrite it in the order y = mx + c: the x part first. Which term has NO x in it?"),
          T("Hoặc thay x = 0: đường thẳng cắt trục y tại y bằng bao nhiêu?", "Or put x = 0: at what y does the line cross the y-axis?")],
        links: [L(11, 3, 2), L(11, 2, 4)], fields: [num("y-intercept", 7)],
        answer: A("y = 7 − 8x = −8x + 7, nên c = 7: y-intercept là 7 (đường cắt trục y tại (0, 7)).", "y = 7 − 8x = −8x + 7, so c = 7: the y-intercept is 7 (the line crosses the y-axis at (0, 7)).",
          "Bài 11.3, ý 3: c là y-intercept, đường cắt trục y tại (0, c). Thứ tự viết không quan trọng: số hạng không có x mới là c.",
          "Lesson 11.3, idea 3: c is the y-intercept, the line crosses the y-axis at (0, c). The order of the terms does not matter: the term without x is c.") },
    ] },
    { id: "Q7", topic: T("Trừ hỗn số", "Subtracting mixed numbers"), items: [
      { id: "a", marks: 2, ask: T("Tính 8 4/7 − 3 2/7. Viết kết quả dưới dạng hỗn số tối giản (simplest form).", "Work out 8 4/7 − 3 2/7. Give the answer as a mixed number in its simplest form."),
        think: [T("Hai phân số đã cùng mẫu chưa? Có thể trừ phần nguyên riêng, phần phân số riêng không?", "Do the fractions already have the same denominator? Can you subtract the whole numbers and the fractions separately?"),
          T("Phần phân số của số bị trừ có đủ lớn để không phải «mượn» 1 không?", "Is the first fraction big enough that you do not need to «borrow» 1?"),
          T("Kiểm tra bằng ước lượng: khoảng 8½ − 3¼ là bao nhiêu?", "Check with an estimate: roughly what is 8½ − 3¼?")],
        links: [L(7, 3, 2), L(7, 3, 1), L(7, 3, 3)], fields: [txt(T("Hỗn số", "Mixed number"), "5 2/7", ["5+2/7", "5 và 2/7", "5 and 2/7"])],
        answer: A("Phần nguyên: 8 − 3 = 5 ; phần phân số: 4/7 − 2/7 = 2/7 ; kết quả 5 2/7 . (Cách khác: 60/7 − 23/7 = 37/7 = 5 2/7.)",
          "Whole numbers: 8 − 3 = 5 ; fractions: 4/7 − 2/7 = 2/7 ; answer 5 2/7 . (Or: 60/7 − 23/7 = 37/7 = 5 2/7.)",
          "Bài 7.3, ý 3: trừ phần nguyên và phần phân số riêng; ý 2: hoặc đổi ra phân số rồi đổi lại hỗn số. Mark scheme: chỉ đáp số hỗn số đúng được 2 điểm; viết 37/7 hoặc bắt đầu đúng (như 5 4/7 − 2/7) được 1 điểm.",
          "Lesson 7.3, idea 3: subtract whole numbers and fractions separately; idea 2: or change to improper fractions and back. Mark scheme: only the correct mixed number scores 2; 37/7 or a correct start (such as 5 4/7 − 2/7) scores 1.") },
    ] },
    { id: "Q8", topic: T("Con quay và xác suất thực nghiệm", "Spinners and experimental probability"),
      stim: [TXT("Con quay cân đối (fair spinner): kim có khả năng chỉ vào mọi hướng như nhau. Chen có bốn con quay như hình. Bạn quay MỘT con 600 lần và kim chỉ vào chữ R 205 lần.",
        "With a fair spinner the arrow is equally likely to point in any direction. Chen has the four spinners shown. He spins ONE of them 600 times and the arrow points to R 205 times."),
      SVG(Q8_SPIN, "Bốn con quay (đánh số 1–4 từ trái sang): 1 chia 4 phần bằng nhau R, S, T, V; 2 chia 3 phần bằng nhau R, S, T; 3 có hai phần R lớn và một phần S; 4 có năm phần R, S, T, V, T",
        "Four spinners (numbered 1–4 from the left): 1 has four equal parts R, S, T, V; 2 has three equal parts R, S, T; 3 has two large R parts and one S part; 4 has five parts R, S, T, V, T")],
      items: [
        { id: "a", marks: 1, ask: T("Chen nhiều khả năng đã dùng con quay nào nhất?", "Which spinner is Chen most likely to have used?"),
          think: [T("Tính xác suất thực nghiệm của R: 205 trên 600 gần với phân số đơn giản nào?", "Work out the experimental probability of R: what simple fraction is 205 out of 600 close to?"),
            T("Với mỗi con quay, phần R chiếm khoảng bao nhiêu phần của hình tròn?", "For each spinner, about what fraction of the circle is R?")],
          links: [L(13, 2, 0), L(13, 2, 3), L(13, 1, 2)], fields: [mc(T("Con quay số", "Spinner"), ["1", "2", "3", "4"], 1)],
          answer: A("205/600 ≈ 200/600 = 1/3. Con quay 2 có R chiếm đúng 1/3 (ba phần bằng nhau). Con quay 1 cho 1/4, con quay 3 cho khoảng 2/3, con quay 4 khoảng 1/5.",
            "205/600 ≈ 200/600 = 1/3. Spinner 2 has R as exactly 1/3 (three equal parts). Spinner 1 gives 1/4, spinner 3 about 2/3, spinner 4 about 1/5.",
            "Bài 13.2, ý 1: xác suất thực nghiệm = số lần xảy ra ÷ số lần thử; ý 4: nhiều lần thử thì nó gần xác suất lý thuyết. Bài 13.1, ý 3: kết quả đồng khả năng thì P = số phần thuận lợi ÷ tổng.",
            "Lesson 13.2, idea 1: experimental probability = times it happened ÷ number of trials; idea 4: with many trials it gets close to the theoretical probability. Lesson 13.1, idea 3: equally likely outcomes give P = favourable ÷ total.") },
      ] },
    { id: "Q9", topic: T("Đối xứng của đa giác đều", "Symmetry of regular polygons"), items: [
      { id: "a", marks: 1, ask: T("Điền số: Bát giác đều (regular octagon) có … trục đối xứng. Lục giác đều (regular hexagon) có đối xứng quay bậc …",
        "Fill in the numbers: A regular octagon has … lines of symmetry. A regular hexagon has rotational symmetry of order …"),
        think: [T("Bát giác có mấy cạnh? Lục giác có mấy cạnh?", "How many sides does an octagon have? A hexagon?"),
          T("Với đa giác đều, số trục đối xứng và bậc đối xứng quay liên hệ thế nào với số cạnh? Thử với hình vuông.", "For a regular polygon, how are the number of lines of symmetry and the order of rotational symmetry linked to the number of sides? Try a square.")],
        links: [L(8, 1, 0), X(8, 1)], fields: [num(T("Trục đối xứng (bát giác)", "Lines of symmetry (octagon)"), 8), num(T("Bậc đối xứng quay (lục giác)", "Order of rotational symmetry (hexagon)"), 6)],
        answer: A("Bát giác đều có 8 cạnh → 8 trục đối xứng. Lục giác đều có 6 cạnh → đối xứng quay bậc 6.", "A regular octagon has 8 sides → 8 lines of symmetry. A regular hexagon has 6 sides → rotational symmetry of order 6.",
          "Bài 8.1, ý 1: đa giác đều n cạnh có n trục đối xứng và đối xứng quay bậc n. Mark scheme: cả hai câu đúng mới được 1 điểm.",
          "Lesson 8.1, idea 1: a regular n-sided polygon has n lines of symmetry and rotational symmetry of order n. Mark scheme: both sentences right for the mark.") },
    ] },
    { id: "Q10", topic: T("Phân tích thành nhân tử", "Factorising"), items: [
      { id: "a", marks: 1, ask: T("Phân tích thành nhân tử (factorise): 6x + 24", "Factorise 6x + 24"),
        think: [T("Tìm ƯCLN của 6 và 24 – số LỚN nhất chia hết cả hai.", "Find the HCF of 6 and 24 – the BIGGEST number that divides both."),
          T("Đặt ƯCLN ra ngoài ngoặc, chia từng số hạng cho nó để biết trong ngoặc là gì. Kiểm tra bằng cách mở ngoặc lại.", "Put the HCF outside the bracket and divide each term by it to see what goes inside. Check by expanding again.")],
        links: [L(2, 4, 0), L(2, 4, 3), L(2, 4, 4)], fields: [txt("6x + 24 =", "6(x+4)", ["6(4+x)", "6 (x + 4)"])],
        answer: A("ƯCLN của 6x và 24 là 6: 6x ÷ 6 = x ; 24 ÷ 6 = 4. Kiểm tra: 6 × x + 6 × 4 = 6x + 24. Kết quả: 6x + 24 = 6(x + 4)",
          "The HCF of 6x and 24 is 6: 6x ÷ 6 = x ; 24 ÷ 6 = 4 → 6(x + 4). Check: 6 × x + 6 × 4 = 6x + 24.",
          "Bài 2.4, ý 1–2: đặt ƯCLN ra ngoài ngoặc; ý 4: phải dùng ƯCLN lớn nhất – mark scheme không cho điểm 3(2x + 8) hay 2(3x + 12) vì chưa phân tích hết.",
          "Lesson 2.4, ideas 1–2: take the HCF outside the bracket; idea 4: it must be the highest factor – the mark scheme gives no mark for 3(2x + 8) or 2(3x + 12), which are only partly factorised.") },
    ] },
    { id: "Q11", topic: T("Góc tạo bởi hai đường thẳng song song", "Angles with parallel lines"),
      stim: [SVG(Q11_LINES, "Hai đường thẳng song song (có mũi tên) bị hai đường thẳng khác cắt. Đường thứ nhất tạo góc x° ở đường song song trên và góc 42° ở đường song song dưới; đường thứ hai tạo góc y° ở trên và góc 33° ở dưới (không đúng tỉ lệ)",
        "Two parallel lines (arrows) crossed by two other straight lines. The first makes angle x° at the upper parallel line and 42° at the lower one; the second makes y° at the top and 33° at the bottom (not to scale)")],
      items: [
        { id: "a", marks: 2, stimShows: true, ask: T("Tìm x và y. Với mỗi giá trị, chọn lý do hình học.", "Find x and y. For each value choose the geometrical reason."),
          think: [T("Nhìn từng đường cắt riêng: góc x và góc đã biết trên CÙNG đường cắt đó nằm ở đâu – giữa hai đường song song hay một trong và một ngoài?", "Look at one crossing line at a time: where are x and the known angle on THAT line – both between the parallels, or one inside and one outside?"),
            T("Hai góc ở hai phía khác nhau của đường cắt, cùng nằm giữa hai đường song song tạo hình chữ Z; hai góc ở cùng vị trí tại hai giao điểm tạo hình chữ F.", "Two angles on opposite sides of the crossing line, both between the parallels, make a Z shape; two angles in the same position at the two crossings make an F shape.")],
          links: [L(5, 1, 2), L(5, 1, 1), L(5, 1, 4)],
          fields: [num("x =", 42), mc(T("Lý do cho x", "Reason for x"), REASON, 0), num("y =", 33), mc(T("Lý do cho y", "Reason for y"), REASON, 1)],
          answer: A("x = 42° vì là góc so le trong (hình chữ Z) với góc 42°. y = 33° vì là góc đồng vị (hình chữ F) với góc 33°.",
            "x = 42° because it is alternate (Z shape) to the 42° angle. y = 33° because it is corresponding (F shape) to the 33° angle.",
            "Bài 5.1, ý 3: góc so le trong bằng nhau; ý 2: góc đồng vị bằng nhau; ý 5: mỗi bước phải nêu lý do. Mark scheme: 1 điểm cho mỗi câu đúng (giá trị + lý do), hoặc 1 điểm nếu chỉ đúng hai giá trị.",
            "Lesson 5.1, idea 3: alternate angles are equal; idea 2: corresponding angles are equal; idea 5: give a reason for every step. Mark scheme: 1 mark for each correct sentence (value + reason), or 1 mark for both values with no reasons.") },
      ] },
    { id: "Q12", topic: T("Ô vuông kỳ diệu với số âm", "A magic square with negative numbers"),
      stim: [SVG(Q12_GRID, "Lưới 3 × 3: hàng trên: trống, trống, −12; hàng giữa: −8, −1, 6; hàng dưới: trống, −16, trống",
        "A 3 × 3 grid: top row: blank, blank, −12; middle row: −8, −1, 6; bottom row: blank, −16, blank")],
      items: [
        { id: "a", marks: 2, ask: T("Điền bốn ô trống sao cho ba số trên mỗi hàng, mỗi cột và mỗi đường chéo có cùng tổng.", "Fill the four blank cells so that the three numbers in each row, each column and each diagonal have the same total."),
          think: [T("Hàng nào đã đủ ba số? Cộng lại để biết tổng chung.", "Which row already has all three numbers? Add them to find the common total."),
            T("Tìm cột chỉ còn thiếu MỘT ô: ô đó = tổng − hai số đã có. Cẩn thận dấu khi trừ số âm.", "Find a column with only ONE empty cell: that cell = total − the two numbers you have. Take care with signs when subtracting negatives."),
            T("Điền xong một ô sẽ mở ra hàng khác. Cuối cùng kiểm tra cả hai đường chéo.", "Each cell you fill opens up another row. Finally check both diagonals.")],
          links: [X(1, 2), L(1, 2, 4)],
          fields: [txt(T("Ô trên trái", "Top left"), "-5", ["−5"]), num(T("Ô trên giữa", "Top middle"), 14), num(T("Ô dưới trái", "Bottom left"), 10), num(T("Ô dưới phải", "Bottom right"), 3)],
          answer: A("−5 ; 14 ; 10 ; 3 (trên trái, trên giữa, dưới trái, dưới phải). Hàng giữa: −8 + (−1) + 6 = −3, tổng chung là −3. Cột giữa: ô trên = −3 − (−1) − (−16) = 14. Hàng trên: ô trái = −3 − 14 − (−12) = −5 ; cột trái: ô dưới = −3 − (−5) − (−8) = 10. Cột phải: ô dưới = −3 − (−12) − 6 = 3. Kiểm tra đường chéo: −5 + (−1) + 3 = −3 và −12 + (−1) + 10 = −3.",
            "−5 ; 14 ; 10 ; 3 (top left, top middle, bottom left, bottom right). Middle row: −8 + (−1) + 6 = −3, so the total is −3. Middle column: top cell = −3 − (−1) − (−16) = 14. Top row: left cell = −3 − 14 − (−12) = −5 ; left column: bottom cell = −3 − (−5) − (−8) = 10. Right column: bottom cell = −3 − (−12) − 6 = 3. Diagonals: −5 + (−1) + 3 = −3 and −12 + (−1) + 10 = −3.",
            "Mở rộng 1.2, ý 1: cộng số âm là trừ, trừ số âm là cộng; ý 2: tìm tổng từ hàng đã đủ, rồi điền ô còn thiếu duy nhất. Mark scheme: 1 điểm khi một hàng, cột hay đường chéo có tổng −3 (hoặc thấy được tổng −3).",
            "Going further 1.2, idea 1: adding a negative is subtracting, subtracting a negative is adding; idea 2: get the total from a full row, then fill the only missing cell. Mark scheme: 1 mark for one row, column or diagonal totalling −3 (or −3 seen).") },
      ] },
    { id: "Q13", topic: T("Thay số âm vào biểu thức", "Substituting a negative number"), items: [
      { id: "a", marks: 2, ask: T("Tính giá trị mỗi biểu thức khi x = −8: (1) 10x² ; (2) 5(12 − x).", "Find the value of each expression when x = −8: (1) 10x² ; (2) 5(12 − x)."),
        think: [T("Trong 10x², chỉ x bị bình phương. Bình phương một số âm cho dấu gì? Làm lũy thừa trước rồi mới nhân với 10.", "In 10x² only x is squared. What sign does squaring a negative give? Do the power first, then multiply by 10."),
          T("Trong 5(12 − x): thay x bằng (−8) có cả dấu ngoặc. Trừ một số âm thì thành gì?", "In 5(12 − x): replace x with (−8), brackets included. What does subtracting a negative become?")],
        links: [L(2, 2, 0), L(2, 2, 1), X(1, 2)], fields: [num("10x² =", 640), num("5(12 − x) =", 100)],
        answer: A("10x² = 10 × (−8)² = 10 × 64 = 640 ; 5(12 − x) = 5 × (12 − (−8)) = 5 × 20 = 100",
          "10x² = 10 × (−8)² = 10 × 64 = 640 ; 5(12 − x) = 5 × (12 − (−8)) = 5 × 20 = 100",
          "Bài 2.2, ý 1: thay số rồi tính đúng thứ tự (lũy thừa trước khi nhân); ý 2: cẩn thận với số âm, (−8)² dương. Mở rộng 1.2, ý 1: 12 − (−8) = 12 + 8. Mark scheme: 1 điểm mỗi giá trị.",
          "Lesson 2.2, idea 1: substitute, then use the order of operations (power before multiplying); idea 2: take care with negatives, (−8)² is positive. Going further 1.2, idea 1: 12 − (−8) = 12 + 8. Mark scheme: 1 mark for each value.") },
    ] },
    { id: "Q14", topic: T("Góc ngoài của tam giác", "Exterior angle of a triangle"),
      stim: [SVG(Q14_TRI, "Tam giác có góc 65° (trên trái) và góc x° (trên phải); một cạnh kéo dài ở đỉnh dưới tạo góc ngoài 120° (không đúng tỉ lệ)",
        "A triangle with angles 65° (top left) and x° (top right); one side is extended at the bottom corner, making an exterior angle of 120° (not to scale)")],
      items: [
        { id: "a", marks: 1, ask: T("Tính x.", "Work out the value of x."),
          think: [T("Góc ngoài 120° KHÔNG kề với hai góc nào của tam giác?", "Which two angles of the triangle are NOT next to the 120° exterior angle?"),
            T("Góc ngoài bằng tổng của hai góc trong đó. Vậy x bằng 120° bớt đi bao nhiêu?", "The exterior angle equals the sum of those two interior angles. So x is 120° minus what?")],
          links: [L(5, 2, 2), L(5, 2, 1)], fields: [num("x =", 55, 0, "°")],
          answer: A("Góc ngoài = tổng hai góc trong không kề: 65° + x° = 120° → x = 120 − 65 = 55 . (Hoặc: góc trong ở đỉnh dưới = 180° − 120° = 60°; x = 180 − 65 − 60 = 55 .)",
            "Exterior angle = sum of the two opposite interior angles: 65° + x° = 120° → x = 120 − 65 = 55 . (Or: interior angle at the bottom = 180° − 120° = 60°; x = 180 − 65 − 60 = 55 .)",
            "Bài 5.2, ý 3: góc ngoài bằng tổng hai góc trong không kề; ý 2: góc ngoài + góc trong kề = 180°.",
            "Lesson 5.2, idea 3: an exterior angle = the sum of the two opposite interior angles; idea 2: exterior + adjacent interior = 180°.") },
      ] },
  ] });
})();

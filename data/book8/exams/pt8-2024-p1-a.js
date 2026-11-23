// 📝 Cambridge Lower Secondary Progression Test, Mathematics Stage 8, Paper 1 (UCLES 2024, 3142_01, 50 marks, 1 hour,
// no calculator). Real past paper: docs/exams/math8/stage8_2024_p1_qp.pdf + stage8_2024_p1_ms.pdf. Format: EXAM_GUIDE.md.
// This file: questions 1–13 (part "a"). Questions 14–26 live in pt8-2024-p1-b.js. Key terms: glossary-pt8-2024-p1.js.
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, n, idea) { return { unit: unit, sec: unit + "." + n, idea: idea }; };
  const X = function (unit, n) { return { unit: unit, sec: unit + "." + n, focus: "extend" }; };
  const mc = function (label, choices, answer) { return { type: "mc", label: label, choices: choices, answer: answer }; };
  const num = function (label, answer, tol, unit) { return { type: "num", label: label, answer: answer, tol: tol || 0, unit: unit || "" }; };
  const txt = function (label, answer, accept) { return { type: "text", label: label, answer: answer, accept: accept || [] }; };
  const A = function (tVi, tEn, wVi, wEn) { return { text: T(tVi, tEn), why: T(wVi, wEn) }; };
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const SVG = function (svg, vi, en) { return { type: "svg", svg: svg, caption: T(vi, en) }; };
  const PAIRS = ["a, b", "a, c", "a, d", "a, e", "b, c", "b, d", "b, e", "c, d", "c, e", "d, e"];

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "pt8-2024-p1"; });
  if (!ex) { ex = { id: "pt8-2024-p1", book: "8", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Progression Test Toán Stage 8 – Paper 1 (đề thật 2024)", "Progression Test Maths Stage 8 – Paper 1 (real paper, 2024)");
  ex.note = T("Đề thật của Cambridge: 26 câu, 50 điểm, 1 giờ, không dùng máy tính. Cần thước kẻ, thước đo góc, compa (giấy can nếu muốn).",
    "A real Cambridge paper: 26 questions, 50 marks, 1 hour, no calculator. You need geometrical instruments (tracing paper optional).");

  // ---- Redrawn figures (line drawings in currentColor so they follow the theme) ----
  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size, italic) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + (italic ? " font-style='italic'" : "") + ">" + s + "</text>";
  };

  // Q4: two parallel lines (arrows), one crossing line; a, d at the upper crossing, b, e, c at the lower one
  const Q4_LINES = SVG0(360, 205) +
    "<path d='M20 50 L340 72 M20 140 L340 162 M70 198 L330 8'/><path d='M102 51.2 L110 56.2 L103 62.2'/><path d='M262 152.2 L270 157.2 L263 163.2'/>" +
    "<path d='M234.8 64.8 A16 16 0 0 1 263.7 56.4'/>" + tx(242.5, 41, "a", "middle", 14, true) +
    "<path d='M240.3 73.5 A13 13 0 0 1 237.8 65'/>" + tx(227.8, 76.5, "d", "middle", 14, true) +
    "<path d='M122.3 147 A16 16 0 0 1 151.2 138.7'/>" + tx(129.9, 123.3, "b", "middle", 14, true) +
    "<path d='M148.7 140.5 A13 13 0 0 1 151.2 149'/>" + tx(161.3, 145.5, "e", "middle", 14, true) +
    "<path d='M154.2 149.2 A16 16 0 0 1 125.3 157.6'/>" + tx(146.6, 181, "c", "middle", 14, true) + "</svg>";

  const Q6_PARA = SVG0(330, 125) + "<polygon points='20,95 70,20 220,20 170,95'/><path d='M140 20 V95' stroke-dasharray='5 4'/><path d='M140 85 h10 v10'/>" +
    tx(146, 62, "4 cm", "start") + "<path d='M20 108 H170 M20 108 l7 -4 M20 108 l7 4 M170 108 l-7 -4 M170 108 l-7 4'/>" + tx(95, 123, "6.5 cm", "middle") +
    tx(320, 55, "NOT TO", "end", 11) + tx(320, 70, "SCALE", "end", 11) + "</svg>";

  const Q8_TILES = (function () {
    let s = SVG0(330, 120);
    let x0 = 20;
    [1, 2, 3, 4].forEach(function (n) {
      for (let c = 0; c < n; c++) for (let r = 0; r < 6; r++) {
        s += "<rect x='" + (x0 + c * 13) + "' y='" + (8 + r * 13) + "' width='13' height='13' fill='currentColor' fill-opacity='0.25'/>";
      }
      s += tx(x0 + n * 6.5, 108, "Pattern " + n, "middle", 11);
      x0 += n * 13 + 45;
    });
    return s + "</svg>";
  })();

  const Q10_TRI = SVG0(330, 215) + "<polygon points='50,185 270,195 150,60'/><path d='M150 60 L102 6'/>" +
    "<path d='M63.7 167.8 A22 22 0 0 1 72 186'/><path d='M244 193.8 A26 26 0 0 1 252.7 175.6'/><path d='M137.5 75.6 A20 20 0 0 1 136.7 45.1'/>" +
    tx(36, 196, "C", "middle", 14, true) + tx(282, 207, "A", "middle", 14, true) + tx(164, 64, "B", "middle", 14, true) + tx(92, 14, "D", "middle", 14, true) +
    tx(76, 180, "61°", "start", 12) + tx(238, 188, "42°", "end", 12) + tx(320, 100, "NOT TO", "end", 11) + tx(320, 115, "SCALE", "end", 11) + "</svg>";

  ex.parts.push({ id: "a", order: 1, title: T("Câu 1–13", "Questions 1–13"), questions: [
    { id: "Q1", topic: T("Các phần của đường tròn", "Parts of a circle"),
      stim: [TXT("Năm phần của một đường tròn: đường kính (diameter), dây cung (chord), bán kính (radius), chu vi đường tròn (circumference), tiếp tuyến (tangent).",
        "Five parts of a circle: diameter, chord, radius, circumference, tangent.")],
      items: [
        { id: "a", marks: 1, ask: T("Phần nào trong năm phần trên KHÔNG phải là một đường thẳng?", "Which of these five parts is NOT a straight line?"),
          think: [T("Vẽ một đường tròn rồi vẽ thử từng phần: phần nào kẻ được bằng thước?", "Draw a circle and try drawing each part: which ones can you rule with a ruler?"),
            T("Phần nào nằm sát mép và đi vòng quanh hình tròn?", "Which part lies along the edge, going all the way round?")],
          links: [X(8, 2), L(8, 2, 0)],
          fields: [mc(T("Phần không thẳng", "Not straight"), [T("đường kính", "diameter"), T("dây cung", "chord"), T("bán kính", "radius"), T("chu vi đường tròn", "circumference"), T("tiếp tuyến", "tangent")], 3)],
          answer: A("Chu vi đường tròn (circumference): nó là đường cong bao quanh. Đường kính, dây cung, bán kính, tiếp tuyến đều kẻ bằng thước được.",
            "The circumference: it is the curved line all the way round. Diameter, chord, radius and tangent can all be ruled with a ruler.",
            "Mở rộng 8.2, ý 3: chu vi là đường bao quanh nên cong; bán kính, đường kính, dây cung, tiếp tuyến là đường thẳng. Bài 8.2, ý 1: chu vi chia đường kính được π.",
            "Going further 8.2, idea 3: the circumference goes round the circle so it is curved; radius, diameter, chord and tangent are straight. Lesson 8.2, idea 1: circumference ÷ diameter = π.") },
      ] },
    { id: "Q2", topic: T("Nhân hai số âm", "Multiplying two negative numbers"), items: [
      { id: "a", marks: 1, ask: T("Tính −6 × −13 (không dùng máy tính).", "Work out −6 × −13 (no calculator)."),
        think: [T("Trước hết quyết định dấu: âm nhân âm cho kết quả âm hay dương?", "Decide the sign first: is negative × negative positive or negative?"),
          T("Rồi nhân hai số không dấu: 6 × 13 = 6 × 10 + 6 × 3.", "Then multiply without signs: 6 × 13 = 6 × 10 + 6 × 3.")],
        links: [L(1, 2, 1)], fields: [num("=", 78)],
        answer: A("Âm × âm = dương; 6 × 13 = 60 + 18 = 78 . Vậy −6 × −13 = 78", "Negative × negative = positive; 6 × 13 = 60 + 18 = 78 . So −6 × −13 = 78",
          "Bài 1.2, ý 2: âm × âm = dương (ví dụ −5 × −2 = 10).", "Lesson 1.2, idea 2: negative × negative = positive (e.g. −5 × −2 = 10).") },
    ] },
    { id: "Q3", topic: T("Chủ thể của công thức", "Subject of a formula"), items: [
      { id: "a", marks: 1, ask: T("Công thức: πdh + 2πr² = A. Chữ nào là chủ thể (subject) của công thức?", "The formula is πdh + 2πr² = A. Which letter is the subject of the formula?"),
        think: [T("Chủ thể là chữ đứng MỘT MÌNH ở một vế của dấu bằng.", "The subject is the letter standing ON ITS OWN on one side of the equals sign."),
          T("Chủ thể không nhất thiết nằm bên trái: nhìn cả hai vế.", "The subject does not have to be on the left: look at both sides.")],
        links: [L(2, 2, 2)], fields: [mc(T("Chữ", "Letter"), ["d", "h", "r", "A"], 3)],
        answer: A("A: nó đứng một mình ở vế phải; công thức dùng để tính A từ d, h và r.", "A: it stands on its own on the right-hand side; the formula works out A from d, h and r.",
          "Bài 2.2, ý 3: công thức là quy tắc có dấu bằng; biến đứng một mình là đại lượng được tính – ở đây nó nằm bên phải.",
          "Lesson 2.2, idea 3: a formula is a rule with an equals sign; the letter on its own is the quantity worked out – here it is on the right.") },
    ] },
    { id: "Q4", topic: T("Góc so le trong, góc đồng vị và góc đối đỉnh", "Alternate angles, corresponding angles and vertically opposite angles"),
      stim: [SVG(Q4_LINES, "Hai đường thẳng song song (có mũi tên) và một đường thẳng cắt cả hai; các góc a, b, c, d, e",
        "Two parallel lines (arrows) and a straight line crossing both; angles a, b, c, d, e")],
      items: [
        { id: "a", marks: 2, ask: T("Chọn hai chữ cho mỗi câu: (1) hai góc so le trong; (2) hai góc đồng vị; (3) hai góc đối đỉnh.",
          "Choose two letters for each sentence: (1) alternate angles; (2) corresponding angles; (3) vertically opposite angles."),
          think: [T("Đối đỉnh: hai góc đối diện nhau ở CÙNG một giao điểm (hình chữ X).", "Vertically opposite: two angles facing each other at the SAME crossing (an X shape)."),
            T("Đồng vị: cùng vị trí (ví dụ phía trên – bên trái) ở hai giao điểm khác nhau (hình chữ F).", "Corresponding: the same position (e.g. above and to the left) at the two different crossings (an F shape)."),
            T("So le trong: nằm GIỮA hai đường song song, ở hai phía khác nhau của đường cắt (hình chữ Z).", "Alternate: BETWEEN the parallel lines, on opposite sides of the crossing line (a Z shape).")],
          links: [L(5, 1, 2), L(5, 1, 1), L(5, 1, 0)],
          fields: [mc(T("So le trong / Alternate", "Alternate"), PAIRS.filter(function (p) { return p !== "a, c"; }), 8),
            mc(T("Đồng vị / Corresponding", "Corresponding"), PAIRS, 0), mc(T("Đối đỉnh / Vertically opposite", "Vertically opposite"), PAIRS, 4)],
          answer: A("So le trong: d và e (cả hai nằm giữa hai đường song song, hai phía đường cắt). Đồng vị: a và b (cùng ở phía trên – bên trái). Đối đỉnh: b và c (đối nhau ở giao điểm dưới).",
            "Alternate: d and e (both between the parallel lines, on opposite sides of the crossing line). Corresponding: a and b (both above and to the left). Vertically opposite: b and c (facing each other at the lower crossing).",
            "Bài 5.1, ý 3 (chữ Z), ý 2 (chữ F), ý 1 (chữ X). Mark scheme: 2 điểm cả ba cặp đúng, 1 điểm khi đúng hai cặp; với câu so le, cặp a và c (so le ngoài) cũng được chấp nhận.",
            "Lesson 5.1, idea 3 (Z shape), idea 2 (F shape), idea 1 (X shape). Mark scheme: 2 marks for all three pairs, 1 mark for two; for alternate, a and c (outside the parallels) is also accepted.") },
      ] },
    { id: "Q5", topic: T("Quy tắc lũy thừa", "Rules for powers"),
      stim: [TXT("Điền một số nguyên vào mỗi phép tính: 13⁰ = … ; (2³)² = … ; 11¹⁵ ÷ 11¹³ = …", "Complete each calculation with a whole number: 13⁰ = … ; (2³)² = … ; 11¹⁵ ÷ 11¹³ = …")],
      items: [
        { id: "a", marks: 3, ask: T("Tính giá trị (một số nguyên) của ba lũy thừa trên.", "Work out the value (a whole number) of each of the three powers."),
          think: [T("Số mũ 0: trong bảng lũy thừa, đi sang trái một ô là chia cho cơ số. Đi từ 13¹ xuống 13⁰ được gì?", "Index 0: moving left in a table of powers divides by the base. What does 13¹ give when you step down to 13⁰?"),
            T("Lũy thừa của lũy thừa: nhân hai số mũ, rồi mới tính giá trị.", "A power of a power: multiply the indices, then work out the value."),
            T("Chia cùng cơ số: trừ số mũ. Số mũ còn lại nhỏ nên tính được bằng tay.", "Dividing with the same base: subtract the indices. The index left is small enough to work out by hand.")],
          links: [L(1, 4, 1), L(1, 4, 3), L(1, 4, 2)],
          fields: [num("13⁰", 1), num("(2³)²", 64), num("11¹⁵ ÷ 11¹³", 121)],
          answer: A("13⁰ = 1 ; (2³)² = 2⁶ = 64 ; 11¹⁵ ÷ 11¹³ = 11² = 121", "13⁰ = 1 ; (2³)² = 2⁶ = 64 ; 11¹⁵ ÷ 11¹³ = 11² = 121",
            "Bài 1.4, ý 2: mọi số (khác 0) mũ 0 bằng 1; ý 4: lũy thừa của lũy thừa thì nhân số mũ; ý 3: chia cùng cơ số thì trừ số mũ. Mark scheme: 1 điểm mỗi số, hoặc 1 điểm nếu viết được 2⁶ và 11².",
            "Lesson 1.4, idea 2: any (non-zero) number to the power 0 is 1; idea 4: power of a power – multiply the indices; idea 3: same base divided – subtract the indices. Mark scheme: 1 mark each, or 1 mark for 2⁶ and 11² seen.") },
      ] },
    { id: "Q6", topic: T("Diện tích hình bình hành", "Area of a parallelogram"),
      stim: [SVG(Q6_PARA, "Hình bình hành: đáy 6.5 cm, chiều cao vuông góc 4 cm (nét đứt, không đúng tỉ lệ)", "A parallelogram: base 6.5 cm, perpendicular height 4 cm (dashed, not to scale)")],
      items: [
        { id: "a", marks: 1, ask: T("Tính diện tích hình bình hành (cm²).", "Work out the area of the parallelogram (cm²)."),
          think: [T("Diện tích hình bình hành dùng đáy và chiều cao VUÔNG GÓC (nét đứt), không dùng cạnh nghiêng.", "A parallelogram's area uses the base and the PERPENDICULAR height (dashed), not the sloping side."),
            T("Nhân số thập phân nhẩm: 6.5 × 4 = 6 × 4 + 0.5 × 4.", "Mental decimal multiplication: 6.5 × 4 = 6 × 4 + 0.5 × 4.")],
          links: [L(15, 2, 0), L(15, 2, 1)], fields: [num("A", 26, 0, "cm²")],
          answer: A("A = đáy × chiều cao = 6,5 × 4 = 24 + 2 = 26 cm²", "A = base × height = 6.5 × 4 = 24 + 2 = 26 cm²",
            "Bài 15.2, ý 1: diện tích hình bình hành = đáy × chiều cao vuông góc; ý 2: cắt ghép thành hình chữ nhật 6,5 × 4.",
            "Lesson 15.2, idea 1: parallelogram area = base × perpendicular height; idea 2: cut and move a triangle to make a 6.5 × 4 rectangle.") },
      ] },
    { id: "Q7", topic: T("Đa giác đều và đối xứng quay", "Regular polygon and rotational symmetry"),
      stim: [TXT("Naomi vẽ một đa giác đều có đúng 13 trục đối xứng.", "Naomi draws a regular polygon with exactly 13 lines of symmetry.")],
      items: [
        { id: "a", marks: 1, ask: T("Đa giác của Naomi có đối xứng quay bậc mấy?", "What is the order of rotational symmetry of Naomi's polygon?"),
          think: [T("Một đa giác đều có bao nhiêu trục đối xứng so với số cạnh của nó? Vậy hình của Naomi có mấy cạnh?", "How does the number of lines of symmetry of a regular polygon compare with its number of sides? So how many sides does Naomi's shape have?"),
            T("Thử với hình vuông: 4 cạnh, 4 trục đối xứng – quay một vòng trùng khít mấy lần?", "Try a square: 4 sides, 4 lines – how many times does it fit onto itself in one full turn?")],
          links: [L(8, 1, 0)], fields: [num(T("Bậc", "Order"), 13)],
          answer: A("Đa giác đều có số trục đối xứng = số cạnh = bậc đối xứng quay. Có 13 trục nên bậc đối xứng quay là 13 .",
            "A regular polygon has as many lines of symmetry as sides, and the same order of rotational symmetry. 13 lines, so the order is 13 .",
            "Bài 8.1, ý 1: đa giác đều n cạnh có n trục đối xứng và đối xứng quay bậc n.", "Lesson 8.1, idea 1: a regular n-sided polygon has n lines of symmetry and rotational symmetry of order n.") },
      ] },
    { id: "Q8", topic: T("Dãy hình bằng ô vuông", "A sequence of tile patterns"),
      stim: [SVG(Q8_TILES, "Bốn hình đầu của dãy: hình n có 6 hàng và n cột ô vuông", "The first four patterns: pattern n has 6 rows and n columns of square tiles"),
        TXT("Đề cho bốn số: 32, 64, 96, 602 ô. Chỉ MỘT số đúng là số ô của một hình trong dãy này.", "The paper lists four numbers: 32, 64, 96 and 602 tiles. Exactly ONE of them could be the number of tiles in a pattern of this sequence.")],
      items: [
        { id: "a", marks: 1, ask: T("Số ô nào có thể là số ô của một hình trong dãy?", "Which number of tiles could make a pattern in this sequence?"),
          think: [T("Đếm số ô ở hình 1, 2, 3, 4. Mỗi hình thêm bao nhiêu ô?", "Count the tiles in patterns 1, 2, 3, 4. How many tiles are added each time?"),
            T("Mọi hình đều có cùng số hàng. Vậy số ô luôn là bội của số nào?", "Every pattern has the same number of rows. So the number of tiles is always a multiple of what?")],
          links: [L(9, 2, 0), L(9, 3, 3)], fields: [mc(T("Số ô / Tiles", "Tiles"), ["32", "64", "96", "602"], 2)],
          answer: A("Hình n có 6n ô (6, 12, 18, 24, …). 96 = 6 × 16 nên là hình số 16. 32, 64 và 602 không chia hết cho 6.",
            "Pattern n has 6n tiles (6, 12, 18, 24, …). 96 = 6 × 16, so it is pattern 16. 32, 64 and 602 are not multiples of 6.",
            "Bài 9.2, ý 1: đếm ô ở mỗi hình để được dãy số; Bài 9.3, ý 4: một số thuộc dãy khi giải 6n = số đó cho n nguyên dương.",
            "Lesson 9.2, idea 1: count the tiles in each pattern to get a sequence; Lesson 9.3, idea 4: a number is in the sequence when 6n = that number has a whole-number solution.") },
      ] },
    { id: "Q9", topic: T("Chia tiền theo tỉ số", "Sharing money in a ratio"),
      stim: [TXT("Mike và Carlos chia một số tiền theo tỉ số 2 : 5. Đề cho bốn câu: Mike nhận 2/5, 5/2, 2/7 hoặc 2/3 số tiền.",
        "Mike and Carlos share some money in the ratio 2 : 5. The paper gives four statements: Mike gets 2/5, 5/2, 2/7 or 2/3 of the money.")],
      items: [
        { id: "a", marks: 1, ask: T("Mike nhận bao nhiêu phần của số tiền?", "What fraction of the money does Mike get?"),
          think: [T("Số tiền được chia thành tất cả bao nhiêu phần bằng nhau?", "Into how many equal parts is the money split altogether?"),
            T("Mike nhận mấy phần trong số đó? Phân số = phần của Mike ÷ tổng số phần (không phải phần của Carlos).", "How many of those parts are Mike's? Fraction = Mike's parts ÷ total parts (not Carlos's parts).")],
          links: [L(12, 2, 0), L(12, 2, 2)], fields: [mc(T("Mike nhận / Mike gets", "Mike gets"), ["2/5", "5/2", "2/7", "2/3"], 2)],
          answer: A("Tổng số phần 2 + 5 = 7 ; Mike nhận 2 phần → 2/7 số tiền.", "Total parts 2 + 5 = 7 ; Mike gets 2 of them → 2/7 of the money.",
            "Bài 12.2, ý 1: cộng các số trong tỉ số để có tổng số phần; ý 3: mỗi người nhận số phần của mình. 2/5 là so Mike với Carlos, không phải với cả số tiền.",
            "Lesson 12.2, idea 1: add the ratio numbers for the total parts; idea 3: each person gets their own parts. 2/5 compares Mike with Carlos, not with all the money.") },
      ] },
    { id: "Q10", topic: T("Góc ngoài của tam giác", "Exterior angle of a triangle"),
      stim: [SVG(Q10_TRI, "Tam giác ABC: góc C = 61°, góc A = 42°; cạnh AB kéo dài qua B tới D (không đúng tỉ lệ)", "Triangle ABC: angle C = 61°, angle A = 42°; AB is extended through B to D (not to scale)")],
      items: [
        { id: "a", marks: 1, ask: T("ABD là một đường thẳng. Tìm góc CBD.", "ABD is a straight line. Find angle CBD."),
          think: [T("Góc CBD nằm ngoài tam giác, giữa cạnh BC và phần kéo dài BD: đó là góc gì?", "Angle CBD is outside the triangle, between BC and the extension BD: what kind of angle is it?"),
            T("Góc này liên quan thế nào với hai góc trong KHÔNG kề với nó?", "How is it related to the two interior angles NOT next to it?")],
          links: [L(5, 2, 2), L(5, 2, 1)], fields: [num("CBD", 103, 0, "°")],
          answer: A("Góc ngoài CBD = 61° + 42° = 103 ° (hoặc: góc ABC = 180° − 61° − 42° = 77°, rồi 180° − 77° = 103 °).",
            "Exterior angle CBD = 61° + 42° = 103 ° (or: angle ABC = 180° − 61° − 42° = 77°, then 180° − 77° = 103 °).",
            "Bài 5.2, ý 3: góc ngoài bằng tổng hai góc trong không kề; ý 2: góc ngoài + góc trong kề = 180°.", "Lesson 5.2, idea 3: an exterior angle = the sum of the two opposite interior angles; idea 2: exterior + adjacent interior = 180°.") },
      ] },
    { id: "Q11", topic: T("Số hạng tổng quát của dãy số", "The nth term of a sequence"), items: [
      { id: "a", marks: 1, ask: T("Một dãy số có số hạng tổng quát n/2 + 5. Tìm số hạng thứ 6.", "A sequence has nth term n/2 + 5. Work out the 6th term."),
        think: [T("Số hạng thứ 6 nghĩa là thay n bằng số nào?", "The 6th term means replacing n with which number?"),
          T("Làm phép chia trước, rồi mới cộng.", "Divide first, then add.")],
        links: [L(9, 3, 1)], fields: [num(T("Số hạng thứ 6", "6th term"), 8)],
        answer: A("n = 6: 6 ÷ 2 + 5 = 3 + 5 = 8", "n = 6: 6 ÷ 2 + 5 = 3 + 5 = 8",
          "Bài 9.3, ý 2: muốn tìm số hạng thứ k thì thay n = k vào biểu thức.", "Lesson 9.3, idea 2: to find the kth term, substitute n = k into the expression.") },
      { id: "b", marks: 2, ask: T("Một dãy số khác bắt đầu: 2, 8, 14, 20, 26, … Tìm số hạng tổng quát (nth term).", "A different sequence starts 2, 8, 14, 20, 26, … Find its nth term."),
        think: [T("Dãy tăng bao nhiêu mỗi bước? Đó là hệ số của n.", "How much does it go up each step? That is the number in front of n."),
          T("Thay n = 1 vào phần 'hệ số × n': được bao nhiêu? Phải bớt hay thêm bao nhiêu để ra số hạng đầu là 2?", "Put n = 1 into 'step × n': what do you get? What must you add or take away to get the first term, 2?"),
          T("Kiểm tra biểu thức với n = 3: phải ra số hạng thứ ba của dãy.", "Check your expression with n = 3: it must give the third term.")],
        links: [L(9, 3, 2), L(9, 2, 3)],
        fields: [txt("nth term", "6n-4", ["6n - 4", "6 × n - 4", "6*n-4", "-4+6n", "2+6(n-1)", "6(n-1)+2"])],
        answer: A("Tăng 6 mỗi bước → 6n. Với n = 1: 6 × 1 = 6, cần bớt 4 để ra 2. Số hạng tổng quát: 6n − 4 (kiểm tra n = 3: 18 − 4 = 14).",
          "Goes up by 6 → 6n. For n = 1: 6 × 1 = 6, take away 4 to get 2. The nth term is 6n − 4 (check n = 3: 18 − 4 = 14).",
          "Bài 9.3, ý 3: hệ số của n bằng mức tăng, rồi thêm/bớt để khớp số hạng đầu. Mark scheme: 1 điểm cho 6n + c hoặc kn − 4; dạng chưa rút gọn như 2 + 6(n − 1) vẫn được đủ điểm.",
          "Lesson 9.3, idea 3: the coefficient of n is the step, then add or subtract to fit the first term. Mark scheme: 1 mark for 6n + c or kn − 4; unsimplified forms like 2 + 6(n − 1) get full marks.") },
    ] },
    { id: "Q12", topic: T("Thứ bậc các tứ giác", "Families of quadrilaterals"),
      stim: [TXT("Đề cho bốn tên tứ giác: hình vuông (squares), hình bình hành (parallelograms), hình thoi (rhombuses), hình diều (kites).",
        "The paper lists four quadrilaterals: squares, parallelograms, rhombuses, kites.")],
      items: [
        { id: "a", marks: 1, ask: T("Chọn một tên để câu sau luôn đúng: \"Mọi hình chữ nhật đều là …\"", "Choose one name so that this is always true: \"All rectangles are …\""),
          think: [T("Liệt kê tính chất của MỌI hình chữ nhật: các cặp cạnh đối thế nào? Các góc thế nào?", "List what EVERY rectangle has: what about its opposite sides? Its angles?"),
            T("Với mỗi tên, hỏi: một hình chữ nhật dài và hẹp có thỏa định nghĩa đó không?", "For each name ask: does a long, thin rectangle fit that definition?")],
          links: [L(8, 1, 2), L(8, 1, 4)],
          fields: [mc(T("Mọi hình chữ nhật đều là", "All rectangles are"), [T("hình vuông", "squares"), T("hình bình hành", "parallelograms"), T("hình thoi", "rhombuses"), T("hình diều", "kites")], 1)],
          answer: A("Hình bình hành: mọi hình chữ nhật có hai cặp cạnh đối song song và bằng nhau. Một hình chữ nhật dài không có 4 cạnh bằng nhau nên không là hình vuông hay hình thoi, và không phải hình diều.",
            "Parallelograms: every rectangle has two pairs of parallel, equal opposite sides. A long rectangle does not have 4 equal sides, so it is not a square or a rhombus, and it is not a kite.",
            "Bài 8.1, ý 3: hình chữ nhật là hình bình hành có thêm 4 góc vuông; ý 5: thứ bậc các tứ giác.", "Lesson 8.1, idea 3: a rectangle is a parallelogram with four right angles; idea 5: the family tree of quadrilaterals.") },
      ] },
    { id: "Q13", topic: T("Thứ tự phép tính và căn bậc hai", "Order of operations and square roots"), items: [
      { id: "a", marks: 1, ask: T("Oliver viết: 1 + 2 × 5² = 75. Oliver đúng hay sai? Giải thích bằng cách tính lại vế trái cho đúng.",
        "Oliver writes 1 + 2 × 5² = 75. Is Oliver correct or not? Explain by working out the left-hand side properly."),
        think: [T("Oliver đã làm phép tính nào trước? (Thử: 1 + 2 rồi … ra 75 không?)", "Which step did Oliver do first? (Try: 1 + 2, then … does it give 75?)"),
          T("Thứ tự đúng: lũy thừa trước, rồi nhân, cuối cùng mới cộng.", "The correct order: powers first, then multiply, add last.")],
        links: [L(1, 2, 4), L(2, 1, 2)],
        fields: [mc(T("Oliver", "Oliver"), [T("Oliver đúng", "Oliver is correct"), T("Oliver sai", "Oliver is not correct")], 1), num("1 + 2 × 5² =", 51)],
        answer: A("Oliver sai. Đúng thứ tự: 5² = 25 ; 2 × 25 = 50 ; 1 + 50 = 51 . Oliver đã cộng 1 + 2 = 3 trước rồi 3 × 25 = 75 – sai thứ tự phép tính.",
          "Oliver is not correct. In order: 5² = 25 ; 2 × 25 = 50 ; 1 + 50 = 51 . Oliver added 1 + 2 = 3 first, then 3 × 25 = 75 – the wrong order of operations.",
          "Bài 1.2, ý 5 và Bài 2.1, ý 3: ngoặc, lũy thừa, nhân chia, rồi cộng trừ. Mark scheme: chọn 'sai' VÀ có giải thích (hoặc phép tính đúng); lý do sai thì 0 điểm.",
          "Lesson 1.2, idea 5 and Lesson 2.1, idea 3: brackets, powers, × ÷, then + −. Mark scheme: tick 'not correct' AND explain (or show the correct working); a wrong reason scores 0.") },
      { id: "b", marks: 2, ask: T("Tính √(3² × 2³ + 28).", "Work out √(3² × 2³ + 28)."),
        think: [T("Dấu căn giống như một dấu ngoặc: tính hết biểu thức bên trong trước.", "The root sign works like a bracket: work out everything inside first."),
          T("Bên trong: lũy thừa trước, rồi nhân, rồi cộng.", "Inside: powers first, then multiply, then add."),
          T("Kết quả bên trong là một số chính phương quen thuộc. Số nào nhân với chính nó ra số đó?", "The inside comes to a familiar square number. Which number times itself makes it?")],
        links: [L(1, 4, 0), L(1, 3, 0), L(1, 2, 4)], fields: [num("=", 10)],
        answer: A("3² = 9, 2³ = 8 ; 9 × 8 = 72 ; 72 + 28 = 100 ; √100 = 10", "3² = 9, 2³ = 8 ; 9 × 8 = 72 ; 72 + 28 = 100 ; √100 = 10",
          "Bài 1.4, ý 1: tính lũy thừa; Bài 1.3, ý 1: √ lấy căn dương. Mark scheme: 1 điểm khi viết được 9 × 8 + 28 (hoặc tốt hơn).",
          "Lesson 1.4, idea 1: work out powers; Lesson 1.3, idea 1: √ means the positive root. Mark scheme: 1 mark for 9 × 8 + 28 (or better).") },
    ] },
  ] });
})();

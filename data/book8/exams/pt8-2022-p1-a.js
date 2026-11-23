// 📝 Cambridge Lower Secondary Progression Test, Mathematics Stage 8, Paper 1 (UCLES 2022, 3142_01, 50 marks, 1 hour,
// no calculator). Real past paper: docs/exams/math8/stage8_2022_p1_qp.pdf + stage8_2022_p1_ms.pdf. Format: EXAM_GUIDE.md.
// This file: questions 1–14 (part "a"). Questions 15–28 live in pt8-2022-p1-b.js. Key terms: glossary-pt8-2022-p1.js.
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

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "pt8-2022-p1"; });
  if (!ex) { ex = { id: "pt8-2022-p1", book: "8", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Progression Test Toán Stage 8 – Paper 1 (đề thật 2022)", "Progression Test Maths Stage 8 – Paper 1 (real paper, 2022)");
  ex.note = T("Đề thật của Cambridge: 28 câu, 50 điểm, 1 giờ, không dùng máy tính. Cần thước kẻ, thước đo góc, compa (giấy can nếu muốn).",
    "A real Cambridge paper: 28 questions, 50 marks, 1 hour, no calculator. You need geometrical instruments (tracing paper optional).");

  // ---- Redrawn figures (line drawings in currentColor so they follow the theme) ----
  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size, italic) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + (italic ? " font-style='italic'" : "") + ">" + s + "</text>";
  };
  const dot = function (x, y) { return "<circle cx='" + x + "' cy='" + y + "' r='2.5' fill='currentColor' stroke='none'/>"; };
  const NTS = function (x, y) { return tx(x, y, "NOT TO", "end", 11) + tx(x, y + 15, "SCALE", "end", 11); };

  // Q7: right-angled triangle with vertices (20, 0), (34, 0), (34, 28); midpoints A (vertical side), B (base), C (sloping side)
  const Q7_TRI = SVG0(330, 235) +
    "<path d='M40 210 H300 M40 210 V12'/><path d='M294 206 L300 210 L294 214 M36 18 L40 12 L44 18'/>" +
    tx(306, 214, "x", "start", 13, true) + tx(34, 12, "y", "end", 13, true) + tx(34, 226, "0", "end", 12) +
    "<polygon points='132,210 196,210 196,46'/><path d='M188 210 V202 H196'/>" +
    dot(196, 128) + dot(164, 210) + dot(164, 128) + tx(203, 132, "A", "start", 13, true) + tx(164, 228, "B", "middle", 13, true) +
    tx(156, 128, "C", "end", 13, true) + tx(196, 38, "(34, 28)", "middle", 12) + tx(124, 228, "(20, 0)", "middle", 12) + NTS(320, 70) + "</svg>";

  // Q8: circle centre C with chord AB a little above the centre
  const Q8_CIRCLE = SVG0(320, 175) + "<circle cx='160' cy='88' r='72'/><path d='M90.4 70 L229.6 70'/>" + dot(160, 88) +
    tx(84, 70, "A", "end", 14, true) + tx(236, 70, "B", "start", 14, true) + tx(160, 106, "C", "middle", 14, true) + "</svg>";

  // Q11: grid −5…5; quadrilateral A(−3, 3), B(0, 4), C(4, 4), D(4, −4); E(4, 0) marked with a cross
  const Q11_GRID = (function () {
    const gx = function (v) { return 135 + v * 20; };
    const gy = function (v) { return 125 - v * 20; };
    let s = SVG0(280, 250) + "<path stroke-width='0.6' stroke-dasharray='3 3' d='";
    for (let i = -5; i <= 5; i++) s += "M" + gx(i) + " " + gy(5) + " V" + gy(-5) + " M" + gx(-5) + " " + gy(i) + " H" + gx(5) + " ";
    s += "'/><path d='M" + gx(-5.6) + " " + gy(0) + " H" + gx(5.8) + " M" + gx(0) + " " + gy(-5.4) + " V" + gy(5.9) + "'/>" +
      "<path d='M" + (gx(5.8) - 6) + " " + (gy(0) - 4) + " L" + gx(5.8) + " " + gy(0) + " L" + (gx(5.8) - 6) + " " + (gy(0) + 4) + "'/>" +
      "<path d='M" + (gx(0) - 4) + " " + (gy(5.9) + 6) + " L" + gx(0) + " " + gy(5.9) + " L" + (gx(0) + 4) + " " + (gy(5.9) + 6) + "'/>";
    for (let i = -5; i <= 5; i++) {
      if (i !== 0) s += tx(gx(i), gy(0) + 13, i < 0 ? "−" + (-i) : String(i), "middle", 10) + tx(gx(0) - 4, gy(i) + 4, i < 0 ? "−" + (-i) : String(i), "end", 10);
    }
    s += tx(gx(0) - 4, gy(0) + 13, "0", "end", 10);
    s += "<polygon stroke-width='2' points='" + [[-3, 3], [0, 4], [4, 4], [4, -4]].map(function (p) { return gx(p[0]) + "," + gy(p[1]); }).join(" ") + "'/>";
    s += "<path stroke-width='2' d='M" + (gx(4) - 4) + " " + (gy(0) - 4) + " l8 8 m0 -8 l-8 8'/>";
    s += tx(gx(-3) - 6, gy(3) + 12, "A", "end", 13, true) + tx(gx(0) + 6, gy(4) - 4, "B", "start", 13, true) +
      tx(gx(4) + 6, gy(4) - 4, "C", "start", 13, true) + tx(gx(4) + 6, gy(-4) + 12, "D", "start", 13, true) +
      tx(gx(4) + 6, gy(0) - 6, "E", "start", 13, true);
    return s + tx(gx(5.8) + 4, gy(0) + 4, "x", "start", 13, true) + tx(gx(0) - 6, gy(5.9) + 4, "y", "end", 13, true) + "</svg>";
  })();

  const Q12_AB = SVG0(330, 130) + "<path d='M60 105 L270 25'/>" + dot(60, 105) + dot(270, 25) +
    tx(52, 110, "A", "end", 14, true) + tx(278, 25, "B", "start", 14, true) + "</svg>";

  // Q13: distance–time graph. Mike 09 00 → 100 km at 10 00, rests to 11 00, then 200 km at 13 00; Samira 10 00 → 200 km at 12 30
  const Q13_GRAPH = (function () {
    const X0 = 60, Y0 = 280;
    const gx = function (h) { return X0 + (h - 9) * 70; };   // 70 px per hour, a small square = 6 minutes
    const gy = function (d) { return Y0 - d * 1.2; };       // 6 px per 5 km
    let s = SVG0(360, 320) + "<path stroke-width='0.4' opacity='0.45' d='";
    for (let i = 0; i <= 40; i++) s += "M" + (X0 + i * 7) + " " + gy(225) + " V" + Y0 + " ";
    for (let j = 0; j <= 45; j++) s += "M" + X0 + " " + (Y0 - j * 6) + " H" + gx(13) + " ";
    s += "'/><path d='M" + X0 + " " + Y0 + " H" + (gx(13) + 18) + " M" + X0 + " " + Y0 + " V" + (gy(225) - 8) + "'/>" +
      "<path d='M" + (gx(13) + 12) + " " + (Y0 - 4) + " L" + (gx(13) + 18) + " " + Y0 + " L" + (gx(13) + 12) + " " + (Y0 + 4) + "'/>" +
      "<path d='M" + (X0 - 4) + " " + (gy(225) - 2) + " L" + X0 + " " + (gy(225) - 8) + " L" + (X0 + 4) + " " + (gy(225) - 2) + "'/>";
    [0, 50, 100, 150, 200].forEach(function (d) { s += "<path d='M" + (X0 - 4) + " " + gy(d) + " H" + X0 + "'/>" + tx(X0 - 6, gy(d) + 4, String(d), "end", 11); });
    ["09 00", "10 00", "11 00", "12 00", "13 00"].forEach(function (t, i) { s += tx(gx(9 + i), Y0 + 15, t, "middle", 11); });
    s += "<path stroke-width='2.2' d='M" + gx(9) + " " + gy(0) + " L" + gx(10) + " " + gy(100) + " L" + gx(11) + " " + gy(100) + " L" + gx(13) + " " + gy(200) + "'/>";
    s += "<path stroke-width='2.2' d='M" + gx(10) + " " + gy(0) + " L" + gx(12.5) + " " + gy(200) + "'/>";
    s += tx(gx(10.15), gy(100) - 6, "Mike", "start", 12) + tx(gx(10.55) - 8, gy(40), "Samira", "end", 12);
    return s + tx(X0 + 4, 10, "km", "start", 11) + tx(gx(11), Y0 + 33, "time", "middle", 12) + "</svg>";
  })();

  const YESNO = [T("tương đương", "equivalent"), T("không tương đương", "not equivalent")];
  const RULES = [T("cộng hoặc trừ k", "add or subtract k"), T("nhân với k", "multiply by k")];
  const LENGTHS = [T("chu vi đường tròn", "circumference"), T("dây cung AB", "chord AB"), T("đường kính", "diameter"), T("bán kính", "radius")];
  const TIMES = (function () {
    const out = [];
    for (let m = 39; m <= 45; m++) { out.push("11:" + m, "11." + m, "11 " + m, "11h" + m, "11" + m); }
    return out.filter(function (t) { return t !== "11:40"; });
  })();

  ex.parts.push({ id: "a", order: 1, title: T("Câu 1–14", "Questions 1–14"), questions: [
    { id: "Q1", topic: T("Xác suất của biến cố không xảy ra", "Probability that an event does not happen"),
      stim: [TXT("Xác suất Naomi thắng trận quần vợt là 0.3", "The probability that Naomi wins her tennis match is 0.3")],
      items: [
        { id: "a", marks: 1, ask: T("Tìm xác suất Naomi KHÔNG thắng trận đấu.", "Find the probability that Naomi does NOT win the match."),
          think: [T("\"Thắng\" và \"không thắng\" là hai kết quả duy nhất. Xác suất của chúng cộng lại bằng bao nhiêu?", "\"Wins\" and \"does not win\" are the only two outcomes. What must their probabilities add up to?"),
            T("Vậy lấy số đó trừ đi xác suất thắng.", "So take that number minus the probability of winning.")],
          links: [L(13, 1, 1), L(13, 1, 0)], fields: [txt(T("Xác suất", "Probability"), "0.7", ["0,7", ".7", "7/10", "70%", "0.70"])],
          answer: A("P(không thắng) = 1 − 0.3 = 0.7", "P(not win) = 1 − 0.3 = 0.7",
            "Bài 13.1, ý 2: P(A không xảy ra) = 1 − P(A). Ý 1: tổng xác suất mọi kết quả bằng 1. Mark scheme chấp nhận 0.7, 7/10 hoặc 70%.",
            "Lesson 13.1, idea 2: P(not A) = 1 − P(A). Idea 1: the probabilities of all outcomes add up to 1. The mark scheme accepts 0.7, 7/10 or 70%.") },
      ] },
    { id: "Q2", topic: T("Lũy thừa: số mũ 0 và chia cùng cơ số", "Powers: index 0 and dividing with the same base"),
      stim: [TXT("Điền một số vào mỗi ô: 8⁰ = ☐ ; 8¹⁵ ÷ 8⁵ = 8^☐ (ô thứ hai là số mũ).", "Write a number in each box: 8⁰ = ☐ ; 8¹⁵ ÷ 8⁵ = 8^☐ (the second box is the index).")],
      items: [
        { id: "a", marks: 2, ask: T("Tìm hai số còn thiếu.", "Find the two missing numbers."),
          think: [T("Trong bảng lũy thừa của 8, đi sang trái một ô là chia cho 8. Từ 8¹ đi xuống 8⁰ được gì?", "In a table of powers of 8, one step left divides by 8. What do you get stepping from 8¹ down to 8⁰?"),
            T("Chia hai lũy thừa cùng cơ số: làm gì với hai số mũ?", "Dividing powers with the same base: what do you do with the two indices?")],
          links: [L(1, 4, 1), L(1, 4, 2)], fields: [num("8⁰ =", 1), num(T("Số mũ trong ô", "Index in the box"), 10)],
          answer: A("8⁰ = 1 ; 8¹⁵ ÷ 8⁵ = 8¹⁵⁻⁵ = 8¹⁰, ô thứ hai là 10", "8⁰ = 1 ; 8¹⁵ ÷ 8⁵ = 8¹⁵⁻⁵ = 8¹⁰, so the second box is 10",
            "Bài 1.4, ý 2: đi sang trái trong bảng lũy thừa là chia cho cơ số nên 8⁰ = 8 ÷ 8 = 1. Ý 3: chia cùng cơ số thì trừ số mũ. Mark scheme: 1 điểm mỗi ô.",
            "Lesson 1.4, idea 2: moving left in a table of powers divides by the base, so 8⁰ = 8 ÷ 8 = 1. Idea 3: same base divided – subtract the indices. Mark scheme: 1 mark for each box.") },
      ] },
    { id: "Q3", topic: T("Căn bậc ba của một số âm", "Cube root of a negative number"), items: [
      { id: "a", marks: 1, ask: T("Tính ∛(−64) (căn bậc ba của −64).", "Work out ∛(−64) (the cube root of −64)."),
        think: [T("Tìm số nào nhân với chính nó BA lần thì được 64.", "Find the number that, multiplied by itself THREE times, gives 64."),
          T("Âm × âm × âm cho kết quả âm hay dương? Vậy căn bậc ba của số âm mang dấu gì?", "Is negative × negative × negative positive or negative? So what sign does the cube root of a negative number have?")],
        links: [L(1, 3, 2), L(1, 2, 1)], fields: [txt("∛(−64) =", "-4", ["−4", "∛(-64)=-4"])],
        answer: A("(−4) × (−4) × (−4) = 16 × (−4) = −64, nên ∛(−64) = −4", "(−4) × (−4) × (−4) = 16 × (−4) = −64, so ∛(−64) = −4",
          "Bài 1.3, ý 3: mọi số (kể cả số âm) có đúng một căn bậc ba, ví dụ ∛(−125) = −5 vì (−5)³ = −125. Ở đây 4³ = 64 nên căn bậc ba của −64 là số âm tương ứng.",
          "Lesson 1.3, idea 3: every number (negative ones too) has exactly one cube root, e.g. ∛(−125) = −5 because (−5)³ = −125. Here 4³ = 64, so the cube root of −64 is the matching negative number.") },
    ] },
    { id: "Q4", topic: T("Đổi km sang dặm", "Converting kilometres to miles"), items: [
      { id: "a", marks: 1, ask: T("32 km = x dặm (làm tròn đến dặm gần nhất). Tìm x.", "32 km = x miles, correct to the nearest mile. Find x."),
        think: [T("Quy ước trong sách: 5 dặm ≈ 8 km. 32 km gồm mấy nhóm 8 km?", "The book's rule: 5 miles ≈ 8 km. How many lots of 8 km are in 32 km?"),
          T("Mỗi nhóm 8 km ứng với 5 dặm. Số dặm phải nhỏ hơn số km.", "Each 8 km is 5 miles. The number of miles must be smaller than the number of km.")],
        links: [L(15, 1, 1), L(15, 1, 3), L(15, 1, 0)], fields: [num("x", 20, 0, T("dặm", "miles"))],
        answer: A("32 ÷ 8 = 4 ; 4 × 5 = 20 dặm. Vậy x = 20", "32 ÷ 8 = 4 ; 4 × 5 = 20 miles. So x = 20",
          "Bài 15.1, ý 1: 5 dặm ≈ 8 km. Ý 2: km sang dặm thì nhân 5/8 (chia 8 rồi nhân 5). Ý 4: số dặm nhỏ hơn số km.",
          "Lesson 15.1, idea 1: 5 miles ≈ 8 km. Idea 2: km to miles – multiply by 5/8 (divide by 8, then multiply by 5). Idea 4: the number of miles is smaller than the number of km.") },
    ] },
    { id: "Q5", topic: T("Rút gọn tỉ số có hai đơn vị khác nhau", "Simplifying a ratio with different units"), items: [
      { id: "a", marks: 1, ask: T("Viết tỉ số 0.2 m : 17 cm ở dạng tối giản (không ghi đơn vị).", "Write the ratio 0.2 m : 17 cm in its simplest form (no units)."),
        think: [T("Hai phần của tỉ số phải cùng đơn vị. Đổi 0.2 m sang cm.", "Both parts of a ratio must be in the same unit. Change 0.2 m into cm."),
          T("Sau khi đổi, hai số còn ước chung nào lớn hơn 1 không? 17 là số nguyên tố.", "After changing, do the two numbers still share a factor bigger than 1? 17 is a prime number.")],
        links: [L(12, 1, 1), L(12, 1, 2)], fields: [txt(T("Tỉ số", "Ratio"), "20:17")],
        answer: A("0.2 m = 20 cm, nên tỉ số là 20 : 17. 17 là số nguyên tố và không chia hết 20, nên 20 : 17 đã tối giản.",
          "0.2 m = 20 cm, so the ratio is 20 : 17. 17 is prime and does not divide 20, so 20 : 17 is already in its simplest form.",
          "Bài 12.1, ý 2: trước khi rút gọn, đưa mọi đại lượng về cùng đơn vị (m với cm). Ý 3: rút gọn bằng cách chia cho ƯCLN – ở đây ƯCLN là 1. Mark scheme: chỉ chấp nhận 20 : 17, không kèm đơn vị.",
          "Lesson 12.1, idea 2: before simplifying, put every quantity in the same unit (m with cm). Idea 3: simplify by dividing by the HCF – here the HCF is 1. Mark scheme: only 20 : 17 is accepted, without units.") },
    ] },
    { id: "Q6", topic: T("Phép tính phân số có ngoặc", "A fraction calculation with brackets"), items: [
      { id: "a", marks: 2, ask: T("Tính 6/7 × (4/5 − 1/3). Viết kết quả là một phân số ở dạng tối giản.", "Work out 6/7 × (4/5 − 1/3). Give your answer as a fraction in its simplest form."),
        think: [T("Ngoặc trước: quy đồng 4/5 và 1/3 với mẫu chung 15, rồi trừ tử số.", "Brackets first: write 4/5 and 1/3 over the common denominator 15, then subtract the numerators."),
          T("Nhân 6/7 với kết quả: tử nhân tử, mẫu nhân mẫu. Có số nào ở tử và ở mẫu rút gọn chéo được không?", "Multiply 6/7 by your result: numerator × numerator, denominator × denominator. Can a number on top cancel with one underneath?"),
          T("Cuối cùng chia cả tử và mẫu cho ƯCLN của chúng.", "Finally divide the top and bottom by their HCF.")],
        links: [L(7, 6, 3), L(7, 6, 1), X(7, 6), X(7, 2)], fields: [txt(T("Phân số", "Fraction"), "2/5")],
        answer: A("4/5 − 1/3 = 12/15 − 5/15 = 7/15 ; 6/7 × 7/15 = 42/105 = 2/5 (hoặc rút gọn chéo: 7 với 7, 6 với 15 chia 3 → 2/1 × 1/5 = 2/5)",
          "4/5 − 1/3 = 12/15 − 5/15 = 7/15 ; 6/7 × 7/15 = 42/105 = 2/5 (or cancel first: 7 with 7, 6 and 15 by 3 → 2/1 × 1/5 = 2/5)",
          "Bài 7.6, ý 4: ngoặc trước rồi mới nhân. Ý 2: trừ hai phân số khác mẫu (quy đồng hoặc phương pháp chéo). Mở rộng 7.6: nhân hai phân số thì tử nhân tử, mẫu nhân mẫu. Mở rộng 7.2: rút gọn bằng cách chia tử và mẫu cho ƯCLN. Mark scheme: 1 điểm cho 7/15 (hoặc 12/15 − 5/15), hoặc cho phân số bằng 2/5 nhưng chưa tối giản.",
          "Lesson 7.6, idea 4: brackets before multiplying. Idea 2: subtracting fractions with different denominators (common denominator or the cross method). Going further 7.6: to multiply fractions, multiply the numerators and the denominators. Going further 7.2: simplify by dividing top and bottom by the HCF. Mark scheme: 1 mark for 7/15 (or 12/15 − 5/15), or for a fraction equal to 2/5 that is not simplified.") },
    ] },
    { id: "Q7", topic: T("Trung điểm các cạnh của tam giác vuông", "Midpoints of the sides of a right-angled triangle"),
      stim: [SVG(Q7_TRI, "Tam giác vuông có các đỉnh (20, 0), (34, 0) và (34, 28); A, B, C là trung điểm ba cạnh (không đúng tỉ lệ)",
        "A right-angled triangle with vertices (20, 0), (34, 0) and (34, 28); A, B, C are the midpoints of the sides (not to scale)")],
      items: [
        { id: "a", marks: 2, ask: T("Tìm tọa độ của A, B và C.", "Find the coordinates of A, B and C."),
          think: [T("Đỉnh thứ ba (góc vuông) nằm trên trục x, thẳng dưới điểm (34, 28): tọa độ của nó là gì?", "The third vertex (the right angle) is on the x-axis directly below (34, 28): what are its coordinates?"),
            T("Trung điểm: lấy trung bình hai hoành độ và trung bình hai tung độ của hai đầu cạnh.", "Midpoint: take the mean of the two x-coordinates and the mean of the two y-coordinates of the ends of the side."),
            T("Mỗi điểm A, B, C nằm trên cạnh nào? Cạnh đứng có mọi điểm cùng hoành độ; cạnh đáy có mọi điểm cùng tung độ.", "Which side is each of A, B, C on? Every point on the upright side has the same x; every point on the base has the same y.")],
          links: [L(14, 2, 1), L(14, 2, 0)],
          fields: [txt("A", "(34,14)", ["34,14"]), txt("B", "(27,0)", ["27,0"]), txt("C", "(27,14)", ["27,14"])],
          answer: A("Đỉnh góc vuông là (34, 0). A = trung điểm của (34, 0) và (34, 28) = (34, 14). B = trung điểm của (20, 0) và (34, 0) = (27, 0). C = trung điểm của (20, 0) và (34, 28) = (27, 14).",
            "The right-angle vertex is (34, 0). A = midpoint of (34, 0) and (34, 28) = (34, 14). B = midpoint of (20, 0) and (34, 0) = (27, 0). C = midpoint of (20, 0) and (34, 28) = (27, 14).",
            "Bài 14.2, ý 2: trung điểm của (x₁, y₁) và (x₂, y₂) là ((x₁ + x₂) ÷ 2, (y₁ + y₂) ÷ 2). Ví dụ C: (20 + 34) ÷ 2 = 27 và (0 + 28) ÷ 2 = 14. Mark scheme: 1 điểm khi đúng một trong ba điểm.",
            "Lesson 14.2, idea 2: the midpoint of (x₁, y₁) and (x₂, y₂) is ((x₁ + x₂) ÷ 2, (y₁ + y₂) ÷ 2). For C: (20 + 34) ÷ 2 = 27 and (0 + 28) ÷ 2 = 14. Mark scheme: 1 mark for any one point correct.") },
      ] },
    { id: "Q8", topic: T("Các độ dài của đường tròn", "Lengths in a circle"),
      stim: [SVG(Q8_CIRCLE, "Đường tròn tâm C với dây cung AB (AB nằm gần tâm nhưng không đi qua tâm)", "A circle with centre C and a chord AB (AB is near the centre but does not pass through it)"),
        TXT("Bốn độ dài: chu vi đường tròn, dây cung AB, đường kính, bán kính.", "Four lengths: circumference, chord AB, diameter, radius.")],
      items: [
        { id: "a", marks: 1, ask: T("Sắp xếp bốn độ dài trên từ ngắn nhất đến dài nhất.", "Put the four lengths in order of size, starting with the shortest."),
          think: [T("Đường kính so với bán kính thế nào?", "How does the diameter compare with the radius?"),
            T("Dây cung dài nhất là dây nào? Dây AB có đi qua tâm không? Nó có dài hơn khoảng cách từ tâm ra mép không?", "Which chord is the longest? Does AB pass through the centre? Is it longer than the distance from the centre to the edge?"),
            T("Chu vi = π × đường kính, với π ≈ 3.14.", "Circumference = π × diameter, with π ≈ 3.14.")],
          links: [X(8, 2), L(8, 2, 1)],
          fields: [mc(T("Ngắn nhất", "Shortest"), LENGTHS, 3), mc(T("Thứ hai", "Second"), LENGTHS, 1), mc(T("Thứ ba", "Third"), LENGTHS, 2), mc(T("Dài nhất", "Longest"), LENGTHS, 0)],
          answer: A("bán kính < dây cung AB < đường kính < chu vi đường tròn. Đường kính = 2 × bán kính và là dây cung dài nhất; AB không qua tâm nên ngắn hơn đường kính, nhưng ở hình này AB dài hơn bán kính; chu vi ≈ 3.14 × đường kính.",
            "radius < chord AB < diameter < circumference. The diameter = 2 × radius and is the longest chord; AB misses the centre so it is shorter than the diameter, but in this diagram it is longer than the radius; the circumference ≈ 3.14 × diameter.",
            "Mở rộng 8.2: bán kính nối tâm với đường tròn, đường kính d = 2r và là dây cung dài nhất. Bài 8.2, ý 2: C = πd nên chu vi dài hơn 3 lần đường kính. Mark scheme: cần đúng cả bốn vị trí.",
            "Going further 8.2: the radius joins the centre to the circle, the diameter d = 2r and is the longest chord. Lesson 8.2, idea 2: C = πd, so the circumference is more than 3 diameters. Mark scheme: all four in the right order for the mark.") },
      ] },
    { id: "Q9", topic: T("Thay số âm vào biểu thức", "Substituting negative numbers into expressions"),
      stim: [TXT("Cho e = −5, f = 7, g = 3.", "Use e = −5, f = 7, g = 3.")],
      items: [
        { id: "a", marks: 3, ask: T("Thay số và tính giá trị của ba biểu thức: e(f − g) ; (f + g)² ; 3e² − 4.", "Substitute to find the value of each expression: e(f − g) ; (f + g)² ; 3e² − 4."),
          think: [T("Luôn tính trong ngoặc trước. e(f − g) nghĩa là e NHÂN với (f − g).", "Always work out the bracket first. e(f − g) means e MULTIPLIED by (f − g)."),
            T("Âm nhân dương cho kết quả âm hay dương?", "Is negative × positive negative or positive?"),
            T("3e²: bình phương e trước (bình phương một số âm luôn dương), rồi mới nhân 3, cuối cùng trừ 4.", "3e²: square e first (the square of a negative number is always positive), then multiply by 3, then subtract 4.")],
          links: [L(2, 2, 0), L(2, 2, 1), L(1, 2, 0)],
          fields: [txt("e(f − g)", "-20", ["−20", "e(f-g)=-20"]),num("(f + g)²", 100), num("3e² − 4", 71)],
          answer: A("e(f − g) = −20, vì −5 × (7 − 3) = −5 × 4 ; (f + g)² = 10² = 100 ; 3e² − 4 = 3 × (−5)² − 4 = 3 × 25 − 4 = 71",
            "e(f − g) = −20, because −5 × (7 − 3) = −5 × 4 ;(f + g)² = 10² = 100 ; 3e² − 4 = 3 × (−5)² − 4 = 3 × 25 − 4 = 71",
            "Bài 2.2, ý 1: thay chữ bằng số rồi tính đúng thứ tự (ngoặc, lũy thừa, nhân chia, cộng trừ). Ý 2: (−5)² = 25 dương. Bài 1.2, ý 1: âm × dương = âm. Mark scheme: 1 điểm mỗi biểu thức.",
            "Lesson 2.2, idea 1: replace each letter by its number, then follow the order of operations. Idea 2: (−5)² = 25 is positive. Lesson 1.2, idea 1: negative × positive = negative. Mark scheme: 1 mark for each expression.") },
      ] },
    { id: "Q10", topic: T("Bất đẳng thức tương đương", "Equivalent inequalities"),
      stim: [TXT("Năm bất đẳng thức: (1) x − 1 > 4 ; (2) 5 > x ; (3) 2x > 10 ; (4) x ≥ 4 ; (5) 5 < x", "Five inequalities: (1) x − 1 > 4 ; (2) 5 > x ; (3) 2x > 10 ; (4) x ≥ 4 ; (5) 5 < x")],
      items: [
        { id: "a", marks: 1, ask: T("Với mỗi bất đẳng thức, cho biết nó có tương đương với x > 5 không.", "For each inequality, say whether it is equivalent to x > 5."),
          think: [T("Tương đương nghĩa là đúng với ĐÚNG các số giống như x > 5. Thử x = 6 (phải đúng) và x = 5 hoặc x = 4.5 (phải sai).", "Equivalent means true for EXACTLY the same numbers as x > 5. Try x = 6 (must be true) and x = 5 or x = 4.5 (must be false)."),
            T("Cộng cùng một số vào hai vế, hoặc nhân hai vế với cùng một số dương, cho bất đẳng thức tương đương.", "Adding the same number to both sides, or multiplying both sides by the same positive number, gives an equivalent inequality."),
            T("Đọc kỹ chiều của dấu: \"5 > x\" nói x lớn hơn hay nhỏ hơn 5?", "Read the sign carefully: does \"5 > x\" say x is bigger or smaller than 5?")],
          links: [L(2, 6, 4), L(2, 6, 0)],
          fields: [mc("(1) x − 1 > 4", YESNO, 0), mc("(2) 5 > x", YESNO, 1), mc("(3) 2x > 10", YESNO, 0), mc("(4) x ≥ 4", YESNO, 1), mc("(5) 5 < x", YESNO, 0)],
          answer: A("Tương đương: x − 1 > 4 (cộng 1 hai vế), 2x > 10 (nhân 2 hai vế), 5 < x (đọc từ phải sang trái là x > 5). Không: 5 > x nghĩa là x < 5; x ≥ 4 đúng cả với x = 4 hay 4.5.",
            "Equivalent: x − 1 > 4 (add 1 to both sides), 2x > 10 (multiply both sides by 2), 5 < x (read right to left it says x > 5). Not: 5 > x means x < 5; x ≥ 4 is also true for x = 4 or 4.5.",
            "Bài 2.6, ý 5: cộng hoặc nhân cùng một số vào hai vế cho bất đẳng thức tương đương (x > 5 tương đương 2x > 10). Ý 1: ý nghĩa các dấu <, >, ≥. Mark scheme: cần đúng cả ba bất đẳng thức tương đương.",
            "Lesson 2.6, idea 5: adding or multiplying both sides by the same number gives an equivalent inequality (x > 5 is equivalent to 2x > 10). Idea 1: what <, > and ≥ mean. Mark scheme: all three equivalent ones needed for the mark.") },
      ] },
    { id: "Q11", topic: T("Phương trình đường thẳng và hệ số góc", "Equations of lines and gradient"),
      stim: [SVG(Q11_GRID, "Tứ giác ABCD trên lưới tọa độ từ −5 đến 5; điểm E là (4, 0)", "Quadrilateral ABCD on a grid from −5 to 5; point E is (4, 0)"),
        TXT("Đọc từ lưới: A(−3, 3), B(0, 4), C(4, 4), D(4, −4), E(4, 0).", "Read from the grid: A(−3, 3), B(0, 4), C(4, 4), D(4, −4), E(4, 0).")],
      items: [
        { id: "a", marks: 1, ask: T("Viết phương trình của một đường thẳng song song với CD.", "Write down the equation of a line that is parallel to CD."),
          think: [T("CD là đường thẳng đứng hay nằm ngang? Mọi điểm trên CD có chung tọa độ nào?", "Is CD vertical or horizontal? Which coordinate do all the points on CD share?"),
            T("Đường thẳng đứng có phương trình dạng \"x = một số\". Đường song song với CD cũng thẳng đứng.", "A vertical line has an equation of the form \"x = a number\". A line parallel to CD is vertical too.")],
          links: [L(14, 4, 0), L(11, 3, 3)],
          scheme: [P("Viết đúng dạng x = k với k là một số bất kỳ (ví dụ x = 4, x = 1, x = −2)", "Writes x = k for any number k (e.g. x = 4, x = 1, x = −2)", ["x =", "x=", "thẳng đứng", "vertical"])],
          answer: A("Ví dụ x = 1 (mọi đường x = k đều được; chính đường CD là x = 4 cũng được chấp nhận).",
            "For example x = 1 (any line x = k works; even the line CD itself, x = 4, is accepted).",
            "Bài 14.4, ý 1: đường thẳng đứng có phương trình x = số. Bài 11.3, ý 4: các đường song song có cùng hệ số góc – mọi đường thẳng đứng song song với nhau. Mark scheme: x = k với k là số bất kỳ.",
            "Lesson 14.4, idea 1: a vertical line has the equation x = number. Lesson 11.3, idea 4: parallel lines have the same gradient – all vertical lines are parallel. Mark scheme: x = k for any number k.") },
        { id: "b", marks: 1, ask: T("Rajiv vẽ đường thẳng y = 5x + 4. Đường này đi qua điểm nào trong A, B, C, D, E?", "Rajiv draws the line y = 5x + 4. Which of the points A, B, C, D, E does it pass through?"),
          think: [T("Một điểm nằm trên đường thẳng khi thay x của điểm vào 5x + 4 ra đúng y của điểm.", "A point is on the line when putting its x into 5x + 4 gives exactly its y."),
            T("Thử điểm nằm trên trục y trước: khi x = 0, 5x + 4 bằng bao nhiêu?", "Try the point on the y-axis first: when x = 0, what is 5x + 4?")],
          links: [L(11, 2, 3), L(11, 3, 2)], fields: [mc(T("Điểm", "Point"), ["A", "B", "C", "D", "E"], 1)],
          answer: A("B(0, 4): 5 × 0 + 4 = 4 ✓. Các điểm khác không thỏa, ví dụ C(4, 4): 5 × 4 + 4 = 24 ≠ 4.",
            "B(0, 4): 5 × 0 + 4 = 4 ✓. The others fail, e.g. C(4, 4): 5 × 4 + 4 = 24 ≠ 4.",
            "Bài 11.2, ý 4: một điểm nằm trên đồ thị khi tọa độ của nó thỏa hàm số. Bài 11.3, ý 3: y = mx + c cắt trục y tại (0, c) – ở đây là (0, 4).",
            "Lesson 11.2, idea 4: a point is on the graph when its coordinates fit the function. Lesson 11.3, idea 3: y = mx + c crosses the y-axis at (0, c) – here (0, 4).") },
        { id: "c", marks: 1, ask: T("Viết phương trình của đường thẳng đi qua A và D.", "Write down the equation of the line through A and D."),
          think: [T("Đường AD có đi qua gốc tọa độ (0, 0) không? Nếu có thì c trong y = mx + c bằng bao nhiêu?", "Does the line AD go through the origin (0, 0)? If so, what is c in y = mx + c?"),
            T("Đi từ A tới D: mỗi khi x tăng 1 thì tung độ thay đổi bao nhiêu? Đó là hệ số góc m.", "Going from A to D: each time x goes up by 1, how much does the other coordinate change? That is the gradient m."),
            T("Kiểm tra bằng cả hai điểm A(−3, 3) và D(4, −4).", "Check with both points A(−3, 3) and D(4, −4).")],
          links: [L(11, 3, 1), L(11, 3, 2), L(11, 3, 0)],
          fields: [txt(T("Phương trình", "Equation"), "y=-x", ["y = −x", "y=-1x", "x+y=0"])],
          answer: A("AD đi qua (0, 0) nên c = 0. Từ A tới D, x tăng 7 còn tung độ giảm 7: hệ số góc −1. Phương trình y = −x (kiểm tra: A: −(−3) = 3 ✓; D: −4 ✓).",
            "AD passes through (0, 0) so c = 0. From A to D, x goes up 7 while the height goes down 7: gradient −1. The equation is y = −x (check: A: −(−3) = 3 ✓; D: −4 ✓).",
            "Bài 11.3, ý 2: m là mức thay đổi khi x tăng 1, m âm thì đường đi xuống. Ý 3: c là chỗ cắt trục y. Ý 1: hàm bậc nhất y = mx + c.",
            "Lesson 11.3, idea 2: m is the change when x goes up by 1; negative m means the line slopes down. Idea 3: c is where it crosses the y-axis. Idea 1: a linear function is y = mx + c.") },
      ] },
    { id: "Q12", topic: T("Dựng đường trung trực", "Constructing a perpendicular bisector"),
      stim: [SVG(Q12_AB, "Đoạn thẳng AB (trong đề dài khoảng 9 cm, nằm nghiêng)", "The line segment AB (about 9 cm long on the paper, sloping)")],
      items: [
        { id: "a", marks: 2, ask: T("Chỉ dùng thước kẻ và compa, dựng đường trung trực của AB. Không tẩy các cung dựng hình. (Vẽ một đoạn AB nghiêng dài khoảng 9 cm lên giấy rồi dựng.)",
          "Using a ruler and compasses only, construct the perpendicular bisector of AB. Do not rub out your construction arcs. (Draw a sloping AB about 9 cm long on paper and construct.)"),
          think: [T("Mở compa rộng HƠN một nửa AB. Đặt mũi nhọn ở A, vẽ một cung cắt qua cả phía trên và phía dưới AB.", "Open the compasses to MORE than half of AB. Put the point on A and draw an arc above and below AB."),
            T("Giữ nguyên độ mở, làm tương tự từ B. Hai cung cắt nhau ở hai điểm.", "Keep the same opening and do the same from B. The arcs cross at two points."),
            T("Nối hai giao điểm bằng thước. Kiểm tra: đường đó có đi qua chính giữa AB và tạo góc vuông không?", "Join the two crossing points with a ruler. Check: does the line go through the middle of AB at a right angle?")],
          links: [L(5, 3, 4)],
          scheme: [P("Có hai cặp cung cùng bán kính (lớn hơn nửa AB) vẽ từ A và từ B, cắt nhau ở hai phía của AB, được giữ lại", "Two pairs of arcs with the same radius (more than half of AB) drawn from A and from B, crossing on both sides of AB, left visible",
            ["cung", "arc", "compa", "compass", "bán kính", "radius"]),
            P("Đường thẳng nối hai giao điểm đi qua trung điểm AB (sai lệch ≤ 2 mm) và vuông góc với AB (sai lệch ≤ 2°)", "The line through the two crossing points passes through the midpoint of AB (within 2 mm) at right angles to AB (within 2°)",
              ["trung điểm", "midpoint", "vuông góc", "perpendicular", "90"])],
          answer: A("Mở compa hơn nửa AB; vẽ cung từ A cắt cả hai phía AB; giữ độ mở, vẽ cung từ B; nối hai giao điểm. Đường đó là đường trung trực: đi qua trung điểm AB và vuông góc với AB.",
            "Open the compasses more than half of AB; draw arcs from A on both sides; keep the opening and draw arcs from B; join the two crossing points. That line is the perpendicular bisector: it passes through the midpoint of AB at right angles.",
            "Bài 5.3, ý 5: đường trung trực của đoạn thẳng đi qua trung điểm và vuông góc với đoạn đó; không tẩy các nét dựng. Mark scheme: 2 điểm khi có cung đúng VÀ đường trung trực chính xác; 1 điểm khi đường chính xác nhưng thiếu cung (không có cung sai).",
            "Lesson 5.3, idea 5: the perpendicular bisector of a segment goes through its midpoint at right angles; do not rub out construction lines. Mark scheme: 2 marks for correct arcs AND an accurate bisector; 1 mark for an accurate bisector without arcs (and no wrong arcs).") },
      ] },
    { id: "Q13", topic: T("Đọc đồ thị quãng đường-thời gian của hai người", "Reading a distance-time graph for two people"),
      stim: [SVG(Q13_GRAPH, "Đồ thị quãng đường-thời gian: trục ngang là giờ (09 00 đến 13 00, mỗi ô nhỏ 6 phút), trục đứng là khoảng cách từ nhà (km, mỗi ô nhỏ 5 km)",
        "Distance-time graph: across is the time (09 00 to 13 00, each small square is 6 minutes), up is the distance from home (km, each small square is 5 km)"),
        TXT("Mike và Samira ở cùng một nhà và đi cùng một con đường đến thăm một người bạn.", "Mike and Samira live in the same house and travel along the same route to visit a friend.")],
      items: [
        { id: "a", marks: 2, ask: T("Hoàn thành: Samira rời nhà sau Mike … phút. Samira vượt Mike lúc … giờ, khi cách nhà … km.",
          "Complete: Samira leaves home … minutes after Mike. Samira passes Mike at the time … at a distance of … km from home."),
          think: [T("Mỗi đường bắt đầu ở đâu trên trục thời gian (ở khoảng cách 0 km)? Hai thời điểm cách nhau bao lâu?", "Where does each line start on the time axis (at 0 km)? How long apart are the two start times?"),
            T("\"Vượt\" là lúc hai người ở cùng chỗ cùng lúc: tìm chỗ hai đường cắt nhau (không tính đoạn đầu ở nhà).", "\"Passes\" means both are at the same place at the same time: find where the two lines cross (not counting the start at home)."),
            T("Từ giao điểm, đi thẳng xuống trục thời gian và sang ngang trục km; đếm ô nhỏ cẩn thận (6 phút và 5 km mỗi ô).", "From the crossing point go straight down to the time axis and across to the km axis; count small squares carefully (6 minutes and 5 km each).")],
          links: [L(11, 4, 1), L(11, 4, 2), L(11, 4, 0)],
          fields: [num(T("Phút", "Minutes"), 60), txt(T("Giờ vượt", "Time passing"), "11:40", TIMES), num(T("Khoảng cách", "Distance"), 135, 3, "km")],
          answer: A("Mike đi lúc 09 00, Samira lúc 10 00: sau 60 phút. Hai đường cắt nhau ở khoảng 11 40, khi cách nhà khoảng 133–135 km (đáp án chấp nhận 11 39 đến 11 45 và 132 đến 138 km).",
            "Mike sets off at 09 00, Samira at 10 00: 60 minutes later. The lines cross at about 11 40, about 133–135 km from home (accepted: 11 39 to 11 45 and 132 to 138 km).",
            "Bài 11.4, ý 2: trên đồ thị quãng đường-thời gian, đoạn nằm ngang là đứng yên, dốc hơn là nhanh hơn. Ý 3: giao điểm hai đường là lúc hai người gặp nhau. Ý 1: từ một điểm, đọc giá trị trên mỗi trục. (Tính kiểm tra: từ 11 00 Mike đi 50 km/h từ 100 km, Samira đi 80 km/h; gặp nhau sau 40 phút, ở khoảng 133 km.) Mark scheme: 1 điểm khi đúng hai trong ba ô.",
            "Lesson 11.4, idea 2: on a distance-time graph a flat part means stopped, steeper means faster. Idea 3: where two lines cross is when the two people meet. Idea 1: from a point, read the value on each axis. (Check by calculation: from 11 00 Mike goes 50 km/h from 100 km, Samira 80 km/h; they meet 40 minutes later at about 133 km.) Mark scheme: 1 mark for two of the three answers.") },
      ] },
    { id: "Q14", topic: T("Quy luật dãy số và số hạng tổng quát", "Sequence rules and the nth term"),
      stim: [{ type: "table", caption: T("Bốn dãy số", "Four sequences"), head: [T("Dãy", "Sequence"), T("Bốn số hạng đầu", "First four terms")],
        rows: [["A", "2, 5, 8, 11, …"], ["B", "3, 6, 12, 24, …"], ["C", "1, 5, 25, 125, …"], ["D", "20, 10, 0, −10, …"]], rowHead: true }],
      items: [
        { id: "a", marks: 1, ask: T("Dãy A có quy luật từ số hạng này sang số hạng kế là \"cộng hoặc trừ k\" (k là số nguyên). Với mỗi dãy B, C, D: quy luật là \"cộng hoặc trừ k\" hay \"nhân với k\"?",
          "Sequence A has the term-to-term rule \"add or subtract k\" (k a whole number). For each of B, C and D: is the term-to-term rule \"add or subtract k\" or \"multiply by k\"?"),
          think: [T("Tìm hiệu giữa hai số hạng liền nhau. Nếu hiệu luôn bằng nhau thì quy luật là cộng hoặc trừ.", "Find the difference between neighbouring terms. If it is always the same, the rule is add or subtract."),
            T("Nếu hiệu thay đổi, thử chia số hạng sau cho số hạng trước: thương có luôn bằng nhau không?", "If the difference changes, try dividing each term by the one before: is the result always the same?")],
          links: [L(9, 1, 1), L(9, 1, 0)],
          fields: [mc("B", RULES, 1), mc("C", RULES, 1), mc("D", RULES, 0)],
          answer: A("B: mỗi số gấp đôi số trước → nhân với 2. C: nhân với 5. D: mỗi lần bớt 10 → trừ 10. Vậy cột \"cộng/trừ k\": A, D; cột \"nhân với k\": B, C.",
            "B: each term doubles → multiply by 2. C: multiply by 5. D: goes down 10 each time → subtract 10. So the \"add/subtract k\" column: A, D; the \"multiply by k\" column: B, C.",
            "Bài 9.1, ý 1: quy luật từ số hạng này sang số hạng kế cho biết cách tính số tiếp theo. Ý 2: quy luật có thể là cộng, trừ một số hoặc gồm phép nhân. Mark scheme: cần đúng cả ba chữ.",
            "Lesson 9.1, idea 1: a term-to-term rule tells you how to get the next term. Idea 2: the rule can add or subtract a number, or multiply. Mark scheme: all three letters correct for the mark.") },
        { id: "b", marks: 1, ask: T("Số hạng tổng quát (nth term) của dãy E là 4n − 1. Tìm số hạng thứ 200 của dãy E.", "The nth term of sequence E is 4n − 1. Find the 200th term of sequence E."),
          think: [T("Số hạng thứ 200 nghĩa là thay n bằng số nào?", "The 200th term means replacing n with which number?"),
            T("Nhân trước, rồi mới trừ 1.", "Multiply first, then subtract 1.")],
          links: [L(9, 3, 1), L(9, 3, 0)], fields: [num(T("Số hạng thứ 200", "200th term"), 799)],
          answer: A("n = 200: 4 × 200 − 1 = 800 − 1 = 799", "n = 200: 4 × 200 − 1 = 800 − 1 = 799",
            "Bài 9.3, ý 2: để tìm số hạng thứ k, thay n = k vào biểu thức của số hạng tổng quát.", "Lesson 9.3, idea 2: to find the kth term, substitute n = k into the nth-term expression.") },
      ] },
  ] });
})();

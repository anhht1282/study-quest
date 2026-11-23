// 📝 Cambridge Lower Secondary Progression Test, Mathematics Stage 8, Paper 2 (UCLES 2011, 45 marks, 55 min,
// calculator allowed). Real past paper: docs/exams/math8/stage8_2011_p2_qp.pdf + stage8_2011_ms.pdf (Paper 2 section).
// Format: EXAM_GUIDE.md. This file: questions 1–12 (part "a"). Questions 13–24 live in pt8-2011-p2-b.js.
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, n, idea) { return { unit: unit, sec: unit + "." + n, idea: idea }; };
  const txt = function (label, answer, accept) { return { type: "text", label: label, answer: answer, accept: accept || [] }; };
  const mc = function (label, choices, answer) { return { type: "mc", label: label, choices: choices, answer: answer }; };
  const num = function (label, answer, tol, unit) { return { type: "num", label: label, answer: answer, tol: tol || 0, unit: unit || "" }; };
  const A = function (tVi, tEn, wVi, wEn) { return { text: T(tVi, tEn), why: T(wVi, wEn) }; };
  const P = function (vi, en, kw) { return { pt: T(vi, en), kw: kw }; };
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const SVG = function (svg, vi, en) { return { type: "svg", svg: svg, caption: T(vi, en) }; };
  const ORDER5 = ["1.5", "1.39", "1.070", "1.3", "1.24"];
  const WORDS = [T("đối đỉnh (opposite)", "opposite"), T("so le trong (alternate)", "alternate"), T("bù nhau (supplementary)", "supplementary"),
    T("đồng vị (corresponding)", "corresponding"), T("phụ nhau (complementary)", "complementary")];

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

  // Q5: RS (top) and PQ (bottom) parallel (arrows), one line crossing both; b, a above PQ; d above RS, c below RS
  const Q5_LINES = SVG0(360, 200) +
    "<path d='M110 60 H330 M40 150 H300 M150 185 L260 15'/>" +
    "<path d='M322 55 L330 60 L322 65 M292 145 L300 150 L292 155'/>" +
    "<path d='M158 150 A15 15 0 0 1 179 140'/><path d='M180 140 A12 12 0 0 1 185 150'/>" +
    "<path d='M219 60 A12 12 0 0 1 237 50'/><path d='M219 60 A12 12 0 0 0 225 70'/>" +
    tx(104, 56, "R", "end") + tx(340, 56, "S", "start") + tx(34, 155, "P", "end") + tx(308, 166, "Q", "start") +
    tx(160, 134, "b", "middle", 15, true) + tx(194, 142, "a", "middle", 15, true) + tx(214, 44, "d", "middle", 15, true) + tx(210, 84, "c", "middle", 15, true) +
    "</svg>";

  // Q8: distance-time graph. 5 minutes = 36 px from x = 60 (8:00); 1 km = 36 px from y = 180 (0 km)
  let grid8 = "";
  for (let i = 0; i <= 9; i++) grid8 += "<path d='M" + (60 + 36 * i) + " 36 V180' stroke-width='0.5'/>";
  for (let j = 0; j <= 4; j++) grid8 += "<path d='M60 " + (180 - 36 * j) + " H384' stroke-width='0.5'/>" + tx(52, 184 - 36 * j, String(j), "end", 12);
  const Q8_GRAPH = SVG0(430, 230) + grid8 +
    "<path d='M60 180 V22 M55 30 L60 20 L65 30 M60 180 H400 M392 175 L402 180 L392 185'/>" +
    "<path d='M60 180 L312 72 H384' stroke-width='2'/>" +
    "<path d='M168 180 L276 72 H312' stroke-width='2'" + DASH + "/>" +
    tx(60, 198, "8:00", "middle", 11) + tx(132, 198, "8:10", "middle", 11) + tx(204, 198, "8:20", "middle", 11) +
    tx(276, 198, "8:30", "middle", 11) + tx(348, 198, "8:40", "middle", 11) + tx(222, 218, "Time (am)", "middle", 12) +
    tx(8, 14, "Distance (km)", "start", 12) + tx(110, 150, "Aaron", "middle", 12) + tx(212, 172, "Bobby", "start", 12) + "</svg>";

  // Q9: empty grid, x and y from −5 to 5 (22 px a unit, origin at 140, 140)
  let grid9 = "";
  for (let k = -5; k <= 5; k++) {
    grid9 += "<path d='M" + (140 + 22 * k) + " 30 V250 M30 " + (140 - 22 * k) + " H250' stroke-width='0.5'/>";
    if (k !== 0) grid9 += tx(140 + 22 * k, 154, String(k).replace("-", "−"), "middle", 10) + tx(134, 144 - 22 * k, String(k).replace("-", "−"), "end", 10);
  }
  const Q9_GRID = SVG0(280, 270) + grid9 + "<path d='M20 140 H262 M140 262 V18' stroke-width='1.5'/>" +
    tx(268, 144, "x", "start", 13, true) + tx(140, 14, "y", "middle", 13, true) + tx(134, 154, "0", "end", 10) + "</svg>";

  // Q11: function machine: input x → ×4 → −3 → output y
  const Q11_MACHINE = SVG0(440, 60) +
    tx(10, 35, "Input (x)", "start", 14) + "<path d='M82 30 H128 M120 25 L128 30 L120 35'/>" +
    "<rect x='132' y='12' width='44' height='36'/>" + tx(154, 36, "× 4", "middle", 14) + "<path d='M180 30 H226 M218 25 L226 30 L218 35'/>" +
    "<rect x='230' y='12' width='44' height='36'/>" + tx(252, 36, "− 3", "middle", 14) + "<path d='M278 30 H324 M316 25 L324 30 L316 35'/>" +
    tx(330, 35, "Output (y)", "start", 14) + "</svg>";

  // Q12: the pie chart as printed: only the Car sector (120°, from the top, clockwise) is drawn
  const Q12_PIE = SVG0(220, 210) + "<circle cx='110' cy='105' r='90'/><path d='M110 15 V105 L188 150'/>" +
    tx(148, 82, "Car", "middle", 13) + "</svg>";

  ex.parts.push({ id: "a", order: 1, title: T("Câu 1–12", "Questions 1–12"), questions: [
    { id: "Q1", topic: T("Sắp xếp số thập phân", "Ordering decimals"),
      stim: [TXT("Năm số thập phân (theo thứ tự trong đề): 1.5   1.39   1.070   1.3   1.24", "Five decimals (in the paper's order): 1.5   1.39   1.070   1.3   1.24")],
      items: [
        { id: "a", marks: 1, ask: T("Viết năm số này theo thứ tự từ NHỎ nhất đến LỚN nhất.", "Write these five numbers in order, starting with the SMALLEST."),
          think: [T("Phần nguyên của cả năm số đều là 1. Vậy phải so hàng nào tiếp theo?", "All five have the same whole-number part, 1. Which place do you compare next?"),
            T("Viết thêm số 0 cho mọi số có 3 chữ số sau dấu phẩy, rồi so như số nguyên.", "Add zeros so every number has 3 digits after the point, then compare them like whole numbers."),
            T("Số nhiều chữ số hơn chưa chắc lớn hơn: 1.3 có thể lớn hơn 1.24 không?", "More digits does not mean bigger: can 1.3 be bigger than 1.24?")],
          links: [L(4, 1, 0), L(4, 1, 1), L(4, 1, 2)],
          fields: [mc("1 (nhỏ nhất / smallest)", ORDER5, 2), mc("2", ORDER5, 4), mc("3", ORDER5, 3), mc("4", ORDER5, 1), mc("5 (lớn nhất / largest)", ORDER5, 0)],
          answer: A("Viết đủ 3 chữ số thập phân: 1.500, 1.390, 1.070, 1.300, 1.240. Thứ tự: 1.070 ; 1.24 ; 1.3 ; 1.39 ; 1.5",
            "With 3 decimal places each: 1.500, 1.390, 1.070, 1.300, 1.240. Order: 1.070 ; 1.24 ; 1.3 ; 1.39 ; 1.5",
            "Bài 4.1, ý 1 và 2: phần nguyên bằng nhau thì so hàng phần mười, phần trăm…; thêm số 0 ở cuối cho cùng số chữ số. Ý 3: 1.3 = 1.300 lớn hơn 1.24 = 1.240. Cả năm số phải đúng chỗ.",
            "Lesson 4.1, ideas 1 and 2: with equal whole parts compare tenths, then hundredths…; add trailing zeros to get the same length. Idea 3: 1.3 = 1.300 is bigger than 1.24 = 1.240. All five must be in place.") },
      ] },
    { id: "Q2", topic: T("Làm tròn đến 2 chữ số thập phân", "Rounding to 2 decimal places"), items: [
      { id: "a", marks: 1, ask: T("Làm tròn số 3.7452 đến 2 chữ số thập phân (decimal places).", "Round the number 3.7452 to 2 decimal places."),
        think: [T("Giữ lại hai chữ số sau dấu phẩy. Chữ số ngay sau chỗ cắt là chữ số nào?", "Keep two digits after the point. Which digit comes just after the cut?"),
          T("Chữ số đó từ 5 trở lên thì tăng chữ số thứ hai, nhỏ hơn 5 thì giữ nguyên. Chỉ nhìn MỘT chữ số đó.", "If that digit is 5 or more, the second digit goes up; if less than 5, it stays. Look at that ONE digit only.")],
        links: [L(4, 3, 4), L(3, 2, 1)], fields: [num("3.7452 ≈", 3.75)],
        answer: A("3.74|52: chữ số sau chỗ cắt là 5 ≥ 5 nên 3.74 thành 3.75", "3.74|52: the digit after the cut is 5, which is 5 or more, so 3.74 becomes 3.75",
          "Bài 4.3, ý 5: làm tròn đến n chữ số thập phân thì nhìn chữ số thứ n + 1. Bài 3.2, ý 2: chữ số đó ≥ 5 thì tăng lên 1.",
          "Lesson 4.3, idea 5: to round to n decimal places look at digit n + 1. Lesson 3.2, idea 2: if that digit is 5 or more, round up.") },
    ] },
    { id: "Q3", topic: T("BCNN và ƯCLN", "LCM and HCF"),
      stim: [TXT("Hussein nói: bội chung nhỏ nhất (lowest common multiple) của 6 và 4 bằng với ước chung lớn nhất (highest common factor) của 36 và 24.",
        "Hussein says: the lowest common multiple of 6 and 4 is the same as the highest common factor of 36 and 24.")],
      items: [
        { id: "a", marks: 2, ask: T("Hussein nói đúng không (Có/Không)? Giải thích.", "Is Hussein correct (Yes/No)? Explain your answer."),
          think: [T("Liệt kê các bội của 6 và các bội của 4. Số đầu tiên có trong cả hai danh sách là gì?", "List the multiples of 6 and the multiples of 4. What is the first number in both lists?"),
            T("Liệt kê các ước của 24 và kiểm tra ước nào cũng chia hết 36. Ước lớn nhất là gì?", "List the factors of 24 and check which also divide 36. Which is the biggest?"),
            T("So sánh hai kết quả, rồi trả lời Có/Không KÈM lý do – chỉ viết Có/Không thì không được điểm.", "Compare the two results, then answer Yes/No WITH a reason – Yes/No alone earns nothing.")],
          links: [L(1, 1, 3), L(1, 1, 2)],
          scheme: [P("Tìm đúng 12 là BCNN của 6 và 4 (hoặc là ƯCLN của 36 và 24)", "Finds 12 as the LCM of 6 and 4 (or as the HCF of 36 and 24)", ["12", "lcm", "bcnn", "hcf", "ưcln"]),
            P("Trả lời Có, vì cả hai đều bằng 12", "Answers Yes, because both are 12", ["yes", "có", "both", "cả hai", "same", "bằng nhau"])],
          answer: A("Có. Bội của 6: 6, 12, …; bội của 4: 4, 8, 12, … nên BCNN(6, 4) = 12. 36 = 2² × 3², 24 = 2³ × 3 nên ƯCLN(36, 24) = 2² × 3 = 12. Cả hai đều bằng 12.",
            "Yes. Multiples of 6: 6, 12, …; multiples of 4: 4, 8, 12, … so LCM(6, 4) = 12. 36 = 2² × 3², 24 = 2³ × 3 so HCF(36, 24) = 2² × 3 = 12. Both are 12.",
            "Bài 1.1, ý 4: ƯCLN lấy thừa số nguyên tố chung với số mũ nhỏ nhất, BCNN lấy mọi thừa số với số mũ lớn nhất. Mark scheme: 1 điểm cho số 12 (BCNN hoặc ƯCLN), 2 điểm khi trả lời Có và giải thích cả hai bằng 12.",
            "Lesson 1.1, idea 4: HCF takes the common prime factors with the smallest powers, LCM takes every prime factor with the biggest powers. Mark scheme: 1 mark for 12 as LCM or HCF, 2 marks for Yes with both shown to be 12.") },
      ] },
    { id: "Q4", topic: T("Xác suất biến cố đối", "Probability of 'not'"),
      stim: [TXT("Gieo một con xúc xắc không cân đối (biased). Xác suất ra mặt 6 là 0.8", "A biased dice is thrown. The probability that it lands on a 6 is 0.8")],
      items: [
        { id: "a", marks: 1, ask: T("Xác suất xúc xắc KHÔNG ra mặt 6 là bao nhiêu?", "What is the probability that it does NOT land on a 6?"),
          think: [T("'Ra 6' và 'không ra 6' là hai khả năng duy nhất. Xác suất của chúng cộng lại bằng mấy?", "'Lands on 6' and 'does not land on 6' are the only two outcomes. What do their probabilities add up to?")],
          links: [L(13, 1, 1), L(13, 1, 0)], fields: [num("P(không ra 6 / not 6) =", 0.2)],
          answer: A("P(không ra 6) = 1 − 0,8 = 0.2", "P(not 6) = 1 − 0.8 = 0.2",
            "Bài 13.1, ý 2: P(A') = 1 − P(A). Xúc xắc không cân đối không làm thay đổi quy tắc này.",
            "Lesson 13.1, idea 2: P(A') = 1 − P(A). A biased dice does not change this rule.") },
      ] },
    { id: "Q5", topic: T("Tên các cặp góc", "Naming pairs of angles"),
      stim: [TXT("Hai đường thẳng PQ và RS song song (parallel). Một đường thẳng cắt cả hai. Các từ được chọn: đối đỉnh (opposite), so le trong (alternate), bù nhau (supplementary), đồng vị (corresponding), phụ nhau (complementary).",
        "Lines PQ and RS are parallel. One line crosses both. Words to choose from: opposite, alternate, supplementary, corresponding, complementary."),
        SVG(Q5_LINES, "b và a ở trên PQ (b bên trái, a bên phải đường cắt); d ở trên RS, c ở dưới RS (cả hai bên trái đường cắt)",
          "b and a are above PQ (b left, a right of the crossing line); d is above RS, c is below RS (both left of the crossing line)")],
      items: [
        { id: "a", marks: 1, ask: T("Hoàn thành: hai góc b và d là hai góc …", "Complete: angles b and d are …"),
          think: [T("b và d có ở CÙNG một vị trí (trên/dưới, trái/phải) tại hai giao điểm không?", "Are b and d in the SAME position (above/below, left/right) at the two crossings?"),
            T("Hình chữ F hay chữ Z?", "An F shape or a Z shape?")],
          links: [L(5, 1, 1)], fields: [mc("b, d", WORDS, 3)],
          answer: A("b và d đều ở phía trên đường song song, bên trái đường cắt: hai góc đồng vị (corresponding).",
            "b and d are both above their parallel line and left of the crossing line: they are corresponding angles.",
            "Bài 5.1, ý 2: góc đồng vị (hình chữ F) nằm ở cùng vị trí tại hai giao điểm và bằng nhau.",
            "Lesson 5.1, idea 2: corresponding angles (F shape) sit in the same position at the two crossings and are equal.") },
        { id: "b", marks: 1, ask: T("Hoàn thành: hai góc a và c là hai góc …", "Complete: angles a and c are …"),
          think: [T("a và c có cùng nằm GIỮA hai đường song song không? Chúng ở cùng phía hay hai phía của đường cắt?", "Are a and c both BETWEEN the parallel lines? Are they on the same side or opposite sides of the crossing line?")],
          links: [L(5, 1, 2)], fields: [mc("a, c", WORDS, 1)],
          answer: A("a và c đều nằm giữa hai đường song song, ở hai phía của đường cắt: hai góc so le trong (alternate).",
            "a and c both lie between the parallel lines, on opposite sides of the crossing line: they are alternate angles.",
            "Bài 5.1, ý 3: góc so le trong (hình chữ Z) nằm giữa hai đường song song, hai bên cát tuyến, và bằng nhau.",
            "Lesson 5.1, idea 3: alternate angles (Z shape) lie between the parallel lines on opposite sides of the crossing line, and are equal.") },
      ] },
    { id: "Q6", topic: T("Chia tiền theo tỉ số", "Sharing money in a ratio"),
      stim: [TXT("$44 được chia cho David, Jo và Mary theo tỉ số (ratio) 2 : 3 : 5.", "$44 is shared between David, Jo and Mary in the ratio 2 : 3 : 5.")],
      items: [
        { id: "a", marks: 2, ask: T("Mỗi người nhận được bao nhiêu đô la?", "How much does each person receive?"),
          think: [T("Tất cả có bao nhiêu phần?", "How many parts are there altogether?"),
            T("Một phần đáng giá bao nhiêu? Rồi nhân với số phần của mỗi người.", "What is one part worth? Then multiply by each person's number of parts."),
            T("Tiền phải viết với 2 chữ số thập phân. Kiểm tra: ba số cộng lại phải bằng 44.", "Money is written with 2 decimal places. Check: the three amounts must add up to 44.")],
          links: [L(12, 2, 0), L(12, 2, 1), L(12, 2, 2), L(12, 2, 3)],
          fields: [num("David $", 8.8, 0, "$"), num("Jo $", 13.2, 0, "$"), num("Mary $", 22, 0, "$")],
          answer: A("2 + 3 + 5 = 10 phần; 1 phần = 44 ÷ 10 = $4.40. David = 2 × 4.4 = 8.8 ($8.80) ; Jo = 3 × 4.4 = 13.2 ($13.20) ; Mary = 5 × 4.4 = 22 ($22.00). Kiểm tra: 8.80 + 13.20 + 22.00 = 44.",
            "2 + 3 + 5 = 10 parts; 1 part = 44 ÷ 10 = $4.40. David = 2 × 4.4 = 8.8 ($8.80) ; Jo = 3 × 4.4 = 13.2 ($13.20) ; Mary = 5 × 4.4 = 22 ($22.00). Check: 8.80 + 13.20 + 22.00 = 44.",
            "Bài 12.2, ý 1–3: cộng số phần, chia để được một phần, nhân với số phần của từng người. Ý 4: tổng phải bằng số tiền ban đầu. Mark scheme: 1 điểm cho việc lấy 44 chia 10; viết 8.8 thay cho $8.80 chỉ được 1 điểm.",
            "Lesson 12.2, ideas 1–3: add the parts, divide to get one part, multiply by each share. Idea 4: the shares must add up to the total. Mark scheme: 1 mark for dividing 44 by 10; writing 8.8 instead of $8.80 earns only 1 mark.") },
      ] },
    { id: "Q7", topic: T("Biểu thức và công thức tính tiền", "Expressions and formulae for cost"),
      stim: [TXT("Một cây bút mực giá 36 xu (cents). Một cây bút chì giá 12 xu.", "Pens cost 36 cents each. Pencils cost 12 cents each.")],
      items: [
        { id: "a", marks: 1, ask: T("(a)(i) Viết biểu thức (expression) cho giá tiền của y cây bút mực (tính bằng xu).", "(a)(i) Write an expression for the cost, in cents, of y pens."),
          think: [T("1 cây giá 36 xu, 2 cây giá 2 × 36, 3 cây giá 3 × 36. Vậy y cây?", "1 pen costs 36 cents, 2 pens cost 2 × 36, 3 pens cost 3 × 36. So y pens?"),
            T("Viết gọn phép nhân số với chữ: bỏ dấu ×, số đứng trước.", "Write a number times a letter in short: drop the × and put the number first.")],
          links: [L(2, 1, 0), L(2, 1, 1)], fields: [txt("cents", "36y", ["36×y", "y×36", "36*y", "y*36"])],
          answer: A("y cây bút, mỗi cây 36 xu: 36 × y = 36y (xu)", "y pens at 36 cents each: 36 × y = 36y (cents)",
            "Bài 2.1, ý 1–2: dùng chữ thay số chưa biết; 36 × y viết gọn là 36y.", "Lesson 2.1, ideas 1–2: a letter stands for the unknown number; 36 × y is written 36y.") },
        { id: "b", marks: 1, ask: T("(a)(ii) Hoàn thành công thức (formula) tính tổng tiền C (xu) của y cây bút mực và z cây bút chì: C = …", "(a)(ii) Complete the formula for the total cost C (cents) of y pens and z pencils: C = …"),
          think: [T("Tiền bút mực em vừa viết ở (i). Tiền z cây bút chì, mỗi cây 12 xu, là bao nhiêu?", "You wrote the cost of the pens in (i). What do z pencils at 12 cents each cost?"),
            T("Tổng tiền = tiền bút mực + tiền bút chì.", "Total cost = cost of pens + cost of pencils.")],
          links: [L(2, 2, 2), L(11, 1, 0)], fields: [txt("C =", "36y+12z", ["12z+36y", "36×y+12×z", "36*y+12*z", "y×36+z×12"])],
          answer: A("Tiền bút mực 36y, tiền bút chì 12z, nên C = 36y + 12z", "Pens cost 36y, pencils cost 12z, so C = 36y + 12z",
            "Bài 2.2, ý 3: công thức là quy tắc có dấu bằng, chữ C bên trái là đại lượng được tính. Bài 11.1, ý 1: tổng = giá mỗi món × số món, cộng các phần lại.",
            "Lesson 2.2, idea 3: a formula is a rule with an equals sign; C on the left is what it works out. Lesson 11.1, idea 1: total = price of each × how many, added together.") },
        { id: "c", marks: 1, ask: T("(b) Tổng tiền C (xu) của q cây thước và s cục tẩy là C = 40q + 15s. Tính tổng tiền của 7 cây thước và 4 cục tẩy.", "(b) The total cost C (cents) of q rulers and s erasers is C = 40q + 15s. Work out the total cost of 7 rulers and 4 erasers."),
          think: [T("Chữ nào thay bằng 7, chữ nào thay bằng 4?", "Which letter is replaced by 7 and which by 4?"),
            T("Nhân trước, cộng sau.", "Multiply first, then add.")],
          links: [L(2, 2, 0), L(11, 1, 2)], fields: [num("cents", 340, 0, "cents")],
          answer: A("q = 7, s = 4: C = 40 × 7 + 15 × 4 = 280 + 60 = 340 (xu)", "q = 7, s = 4: C = 40 × 7 + 15 × 4 = 280 + 60 = 340 (cents)",
            "Bài 2.2, ý 1: thế số vào rồi tính đúng thứ tự (nhân trước, cộng sau). Bài 11.1, ý 3: thay giá trị đầu vào để tính đầu ra.",
            "Lesson 2.2, idea 1: substitute, then work in the right order (multiply before adding). Lesson 11.1, idea 3: put an input in to get the output.") },
      ] },
    { id: "Q8", topic: T("Đọc đồ thị quãng đường–thời gian", "Reading a distance-time graph"),
      stim: [TXT("Hai anh em Aaron và Bobby học cùng trường. Aaron rời nhà lúc 8:00 am và đi bộ đến trường. Bobby rời nhà lúc 8:15 am, đạp xe và đến trường lúc 8:30 am. Đồ thị quãng đường–thời gian (distance-time graph) bên dưới cho thấy hành trình của hai người (Bobby: nét đứt).",
        "Brothers Aaron and Bobby go to the same school. Aaron leaves home at 8:00 am and walks. Bobby leaves home at 8:15 am, cycles and arrives at 8:30 am. The distance-time graph below shows their journeys (Bobby: dashed line)."),
        SVG(Q8_GRAPH, "Trục ngang: thời gian (mỗi ô 5 phút); trục đứng: quãng đường (km). Nét liền: Aaron; nét đứt: Bobby.",
          "Across: time (each square is 5 minutes); up: distance (km). Solid line: Aaron; dashed line: Bobby.")],
      items: [
        { id: "a", marks: 1, ask: T("Aaron đến trường lúc mấy giờ?", "At what time did Aaron arrive at school?"),
          think: [T("Đến trường là lúc đường của Aaron thôi đi lên và nằm ngang.", "Arriving is where Aaron's line stops rising and goes flat."),
            T("Mỗi ô ngang là 5 phút. Điểm đó nằm giữa hai mốc nào?", "Each square across is 5 minutes. Between which two labels is that point?")],
          links: [L(11, 4, 0), L(11, 4, 1)], fields: [txt("Giờ / Time", "8:35", ["8.35", "8:35am", "8.35am", "08:35", "8h35", "8 giờ 35", "8 giờ 35 phút"])],
          answer: A("Đường của Aaron lên tới 3 km và nằm ngang ở giữa 8:30 và 8:40, tức là lúc 8:35 am.", "Aaron's line reaches 3 km and goes flat halfway between 8:30 and 8:40, so at 8:35 am.",
            "Bài 11.4, ý 1: từ đồ thị đọc sang trục. Ý 2: đoạn nằm ngang nghĩa là đứng yên – Aaron đã tới trường.",
            "Lesson 11.4, idea 1: read across from the graph to the axis. Idea 2: a flat part means not moving – Aaron has arrived.") },
        { id: "b", marks: 1, ask: T("Trường cách nhà hai anh em bao xa?", "How far is the school from the brothers' home?"),
          think: [T("Khi đã tới trường, đường nằm ngang ở độ cao nào trên trục quãng đường?", "Once at school, the line is flat at what height on the distance axis?")],
          links: [L(11, 4, 0)], fields: [num("km", 3, 0, "km")],
          answer: A("Cả hai đường nằm ngang ở mức 3 km, nên trường cách nhà 3 km.", "Both lines go flat at 3 km, so the school is 3 km from home.",
            "Bài 11.4, ý 1: đọc giá trị trên trục đứng tại phần nằm ngang của đồ thị.", "Lesson 11.4, idea 1: read the value on the vertical axis at the flat part of the graph.") },
        { id: "c", marks: 1, ask: T("Bobby vượt qua Aaron lúc mấy giờ?", "At what time does Bobby pass Aaron?"),
          think: [T("Vượt qua nghĩa là cùng một lúc ở cùng một chỗ. Trên đồ thị đó là chỗ nào của hai đường?", "Passing means being at the same place at the same time. Where is that on the two lines?"),
            T("Từ chỗ hai đường cắt nhau, kẻ thẳng xuống trục thời gian và đếm phút từ mốc gần nhất.", "From where the lines cross, go straight down to the time axis and count minutes from the nearest label.")],
          links: [L(11, 4, 2)], fields: [txt("Giờ / Time", "8:26", ["8:27", "8.26", "8.27", "8:26am", "8:27am", "8.26am", "8.27am", "08:26", "08:27", "8h26", "8h27"])],
          answer: A("Hai đường cắt nhau ở khoảng 2,2 km, ngay sau 8:25 – khoảng 8:26 am (mark scheme chấp nhận 8:26 hoặc 8:27). Tính chính xác: Aaron 3 km trong 35 phút, Bobby 3 km trong 15 phút; gặp nhau sau 26¼ phút.",
            "The lines cross at about 2.2 km, just after 8:25 – about 8:26 am (the mark scheme accepts 8:26 or 8:27). Exactly: Aaron does 3 km in 35 min, Bobby 3 km in 15 min; they meet after 26¼ minutes.",
            "Bài 11.4, ý 3: giao điểm của hai đường là lúc hai người ở cùng một chỗ – Bobby vượt Aaron ở đó.",
            "Lesson 11.4, idea 3: where two lines cross, both people are at the same place – that is where Bobby passes Aaron.") },
      ] },
    { id: "Q9", topic: T("Bảng giá trị và đồ thị y = 2x − 3", "Table of values and graph of y = 2x − 3"),
      stim: [{ type: "table", caption: T("Bảng giá trị (table of values) của y = 2x − 3 (đề cho sẵn hai ô)", "Table of values for y = 2x − 3 (two cells are given)"),
        head: ["x", "−1", "0", "1", "2", "3"], rows: [["y", "…", "−3", "…", "1", "…"]], rowHead: true }],
      items: [
        { id: "a", marks: 1, ask: T("Điền các ô còn trống: y khi x = −1, x = 1 và x = 3.", "Fill in the missing values: y when x = −1, x = 1 and x = 3."),
          think: [T("Thay từng giá trị x vào: nhân 2 trước, rồi trừ 3.", "Put each x value in: multiply by 2 first, then subtract 3."),
            T("Cẩn thận với số âm: 2 × (−1) là bao nhiêu? Rồi trừ thêm 3 thì về phía nào trên trục số?", "Careful with negatives: what is 2 × (−1)? Taking away 3 more moves which way on the number line?"),
            T("Kiểm tra: mỗi khi x tăng 1 thì y tăng đều một lượng.", "Check: each time x goes up by 1, y goes up by the same amount.")],
          links: [L(11, 2, 0), L(1, 2, 0)],
          fields: [txt("x = −1 → y =", "-5", ["−5", "y=-5", "y=−5"]), txt("x = 1 → y =", "-1", ["−1", "y=-1", "y=−1"]), txt("x = 3 → y =", "3", ["+3"])],
          answer: A("x = −1: 2 × (−1) − 3 = −5, vậy y = −5 ; x = 1: 2 − 3, vậy y = −1 ; x = 3: 6 − 3, vậy y = 3 (y tăng 2 mỗi bước: −5, −3, −1, 1, 3).",
            "x = −1: 2 × (−1) − 3 = −5, so y = −5 ; x = 1: 2 − 3, so y = −1 ; x = 3: 6 − 3, so y = 3 (y goes up by 2 each step: −5, −3, −1, 1, 3).",
            "Bài 11.2, ý 1: thay x vào hàm để tính y. Bài 1.2, ý 1: 2 × (−1) = −2. Cả ba ô phải đúng mới được điểm.",
            "Lesson 11.2, idea 1: substitute x into the function to get y. Lesson 1.2, idea 1: 2 × (−1) = −2. All three must be right for the mark.") },
        { id: "b", marks: 1, ask: T("Vẽ các điểm lên lưới tọa độ (x, y từ −5 đến 5) và vẽ đường thẳng y = 2x − 3.", "Plot the points on the grid (x and y from −5 to 5) and draw the line y = 2x − 3."),
          stim: [SVG(Q9_GRID, "Lưới tọa độ: x và y từ −5 đến 5 (vẽ vào giấy của em)", "Coordinate grid: x and y from −5 to 5 (draw it on your own paper)")],
          think: [T("Mỗi cột của bảng là một điểm có tọa độ (x, y).", "Each column of the table is a point with coordinates (x, y)."),
            T("Các điểm có thẳng hàng không? Dùng thước nối qua tất cả.", "Do the points lie in a straight line? Use a ruler to join through all of them.")],
          links: [L(11, 2, 1), L(11, 3, 0)],
          scheme: [P("Vẽ đúng các điểm (−1, −5), (0, −3), (1, −1), (2, 1), (3, 3) và nối thành một đường thẳng bằng thước", "Plots (−1, −5), (0, −3), (1, −1), (2, 1), (3, 3) correctly and joins them with one ruled straight line",
            ["straight", "thẳng", "ruler", "thước", "(0, −3)", "(3, 3)", "plot", "điểm", "points"])],
          answer: A("Đánh dấu năm điểm (−1, −5), (0, −3), (1, −1), (2, 1), (3, 3); chúng thẳng hàng. Dùng thước kẻ một đường thẳng qua cả năm điểm (có thể kéo dài).",
            "Mark the five points (−1, −5), (0, −3), (1, −1), (2, 1), (3, 3); they are in a line. Rule one straight line through all five (it may go further).",
            "Bài 11.2, ý 2: mỗi cặp (x, y) là một điểm; nối lại thành đường thẳng. Bài 11.3, ý 1: y = mx + c luôn là đường thẳng. Mark scheme chấp nhận đường dừng ở (−1, −5) và (3, 3) và không ghi tên.",
            "Lesson 11.2, idea 2: each (x, y) pair is a point; join them with a straight line. Lesson 11.3, idea 1: y = mx + c is always a straight line. The mark scheme accepts a line stopping at (−1, −5) and (3, 3), with no label.") },
        { id: "c", marks: 1, ask: T("Điểm có tọa độ (15, 29) có nằm trên đường y = 2x − 3 không? Giải thích.", "Is the point with coordinates (15, 29) on the line y = 2x − 3? Explain your answer."),
          think: [T("Đường quá ngắn để nhìn. Hãy thay x = 15 vào hàm số.", "The line is too short to look. Put x = 15 into the function instead."),
            T("So sánh y em tính được với 29.", "Compare the y you get with 29.")],
          links: [L(11, 2, 3)],
          scheme: [P("Trả lời Không, vì 2 × 15 − 3 = 27 chứ không phải 29", "Answers No, because 2 × 15 − 3 = 27, not 29", ["no", "không", "27", "2 × 15", "not on"])],
          answer: A("Không. Khi x = 15 thì y = 2 × 15 − 3 = 27 ≠ 29, nên (15, 29) không nằm trên đường.", "No. When x = 15, y = 2 × 15 − 3 = 27 ≠ 29, so (15, 29) is not on the line.",
            "Bài 11.2, ý 4: một điểm nằm trên đồ thị khi tọa độ của nó thỏa hàm số. Chỉ viết Không mà không giải thích thì không được điểm.",
            "Lesson 11.2, idea 4: a point is on the graph when its coordinates fit the function. 'No' without an explanation earns no mark.") },
      ] },
    { id: "Q10", topic: T("Tích các thừa số nguyên tố", "Product of prime factors"), items: [
      { id: "a", marks: 2, ask: T("Viết 6600 thành tích các thừa số nguyên tố (prime factors).", "Write 6600 as a product of its prime factors."),
        think: [T("Vẽ cây thừa số: tách 6600 thành hai số dễ, ví dụ 66 × 100, rồi tách tiếp.", "Draw a factor tree: split 6600 into two easy numbers, such as 66 × 100, and keep splitting."),
          T("Dừng khi mọi đầu cành là số nguyên tố. Có bao nhiêu số nguyên tố khác nhau?", "Stop when every branch ends in a prime. How many different primes are there?"),
          T("Gộp các thừa số giống nhau bằng số mũ, rồi nhân lại để kiểm tra.", "Group equal factors with powers, then multiply back to check.")],
        links: [L(1, 1, 1), L(1, 1, 2), L(1, 1, 0)],
        fields: [txt("6600 =", "2³×3×5²×11", ["2^3×3×5^2×11", "2×2×2×3×5×5×11", "2³×5²×3×11", "2^3×5^2×3×11", "11×5²×3×2³", "3×11×2³×5²"])],
        answer: A("6600 = 66 × 100 = (2 × 3 × 11) × (2 × 2 × 5 × 5) = 2 × 2 × 2 × 3 × 5 × 5 × 11. Viết gọn: 6600 = 2³ × 3 × 5² × 11",
          "6600 = 66 × 100 = (2 × 3 × 11) × (2 × 2 × 5 × 5) = 2 × 2 × 2 × 3 × 5 × 5 × 11. In index form: 6600 = 2³ × 3 × 5² × 11",
          "Bài 1.1, ý 2: cây thừa số tách đến khi mọi đầu cành là số nguyên tố. Ý 3: viết gọn bằng số mũ. Mark scheme: 1 điểm cho cây thừa số đúng hoặc tìm đủ bốn số nguyên tố 2, 3, 5, 11.",
          "Lesson 1.1, idea 2: a factor tree splits until every branch is prime. Idea 3: write it with powers. Mark scheme: 1 mark for a correct tree or for finding the four primes 2, 3, 5 and 11.") },
    ] },
    { id: "Q11", topic: T("Máy hàm số (ánh xạ)", "A function machine (mapping)"),
      stim: [TXT("Một ánh xạ (mapping) nhân đầu vào với 4 rồi trừ 3. Đầu vào là x thì đầu ra là y.", "A mapping multiplies the input by 4 and then subtracts 3. When the input is x, the output is y."),
        SVG(Q11_MACHINE, "Đầu vào x → × 4 → − 3 → đầu ra y", "Input x → × 4 → − 3 → output y")],
      items: [
        { id: "a", marks: 1, ask: T("Viết biểu thức của y theo x: y = …", "Write an expression for y using x: y = …"),
          think: [T("Bước đầu: x nhân 4 viết gọn thế nào?", "First step: how do you write x times 4 in short?"),
            T("Bước hai làm gì với kết quả đó?", "What does the second step do to that result?")],
          links: [L(9, 4, 2), L(9, 4, 1)], fields: [txt("y =", "4x-3", ["4x−3", "4×x-3", "-3+4x", "x4-3"])],
          answer: A("x → 4x → 4x − 3, vậy y = 4x − 3", "x → 4x → 4x − 3, so y = 4x − 3",
            "Bài 9.4, ý 3: viết hàm số bằng phương trình y = …; 'nhân 4 rồi trừ 3' là y = 4x − 3.", "Lesson 9.4, idea 3: write the function as y = …; 'multiply by 4 then subtract 3' is y = 4x − 3.") },
        { id: "b", marks: 1, ask: T("Tìm x khi y = 31.", "Work out the value of x when y = 31."),
          think: [T("Đi ngược máy: bắt đầu từ đầu ra, làm phép tính ngược theo thứ tự ngược lại.", "Run the machine backwards: start at the output and do the inverse operations in reverse order."),
            T("Ngược của 'trừ 3' là gì? Ngược của 'nhân 4' là gì?", "What undoes 'subtract 3'? What undoes 'multiply by 4'?")],
          links: [L(9, 4, 3), L(11, 1, 2)], fields: [num("x =", 8.5)],
          answer: A("31 + 3 = 34 ; 34 ÷ 4 = 8.5 (= 8½). Thử lại: 4 × 8,5 − 3 = 31.", "31 + 3 = 34 ; 34 ÷ 4 = 8.5 (= 8½). Check: 4 × 8.5 − 3 = 31.",
            "Bài 9.4, ý 4: hàm ngược đảo từng phép tính theo thứ tự ngược lại: cộng 3 rồi chia 4. Bài 11.1, ý 3: biết đầu ra thì giải phương trình 4x − 3 = 31.",
            "Lesson 9.4, idea 4: the inverse undoes each step in reverse order: add 3, then divide by 4. Lesson 11.1, idea 3: knowing the output, solve 4x − 3 = 31.") },
      ] },
    { id: "Q12", topic: T("Lập biểu đồ tròn", "Drawing a pie chart"),
      stim: [TXT("Bảng cho biết học sinh một lớp đi đến trường bằng cách nào. Có thể vẽ biểu đồ tròn (pie chart) cho dữ liệu này.", "The table shows how the students in a class travel to school. A pie chart can be drawn to show this information."),
        { type: "table", caption: T("Cách đi đến trường", "Method of travel"), head: [T("Cách đi", "Method of travel"), T("Tần số", "Frequency"), T("Góc trong biểu đồ tròn", "Angle in pie chart")],
          rows: [[T("Ô tô", "Car"), "10", "120°"], [T("Đi bộ", "Walk"), "9", "…"], [T("Xe buýt", "Bus"), "8", "…"], [T("Xe đạp", "Cycle"), "3", "36°"], [T("Tổng", "Total"), "30", "…"]], rowHead: true }],
      items: [
        { id: "a", marks: 1, ask: T("Điền góc của Đi bộ (Walk) và Xe buýt (Bus) vào bảng.", "Fill in the angles for Walk and Bus in the table."),
          think: [T("30 học sinh chiếm cả hình tròn 360°. Một học sinh ứng với bao nhiêu độ?", "30 students fill the whole 360° circle. How many degrees is one student?"),
            T("Nhân số độ của một học sinh với tần số của mỗi dòng. Kiểm tra với dòng Ô tô: 10 học sinh có ra 120° không?", "Multiply the degrees for one student by each frequency. Check with Car: do 10 students give 120°?")],
          links: [L(16, 4, 1), L(16, 4, 0)], fields: [num("Walk / Đi bộ", 108, 0, "°"), num("Bus / Xe buýt", 96, 0, "°")],
          answer: A("360° ÷ 30 = 12° mỗi học sinh. Đi bộ: 9 × 12° = 108° ; Xe buýt: 8 × 12° = 96° ; Tổng 120 + 108 + 96 + 36 = 360°.",
            "360° ÷ 30 = 12° per student. Walk: 9 × 12° = 108° ; Bus: 8 × 12° = 96° ; Total 120 + 108 + 96 + 36 = 360°.",
            "Bài 16.4, ý 2: góc = (tần số ÷ tổng) × 360°, và các góc cộng lại bằng 360°. Mark scheme: phải có 108° và 96°; ô Tổng 360° có thể bỏ trống.",
            "Lesson 16.4, idea 2: angle = (frequency ÷ total) × 360°, and the angles add up to 360°. Mark scheme: 108° and 96° must be seen; the 360° total may be left out.") },
        { id: "b", marks: 2, ask: T("Hoàn thành và ghi tên các phần của biểu đồ tròn (đề đã vẽ sẵn phần Ô tô).", "Complete and label the pie chart (the Car sector is already drawn)."),
          stim: [SVG(Q12_PIE, "Biểu đồ tròn của đề: chỉ có hình quạt Ô tô (từ bán kính thẳng đứng, theo chiều kim đồng hồ)", "The paper's pie chart: only the Car sector is drawn (from the upright radius, clockwise)")],
          think: [T("Đặt thước đo góc ở tâm, vạch 0 trùng với bán kính cuối của phần Ô tô, rồi đo góc của phần kế tiếp.", "Put the protractor on the centre with 0 on the last line of the Car sector, then measure the next sector's angle."),
            T("Đo tiếp từ đường vừa kẻ. Phần cuối cùng phải còn đúng góc của Xe đạp.", "Measure on from the line you just drew. The last gap should be exactly the Cycle angle."),
            T("Ghi tên vào MỖI hình quạt – thiếu tên sẽ mất điểm.", "Write a label in EVERY sector – missing labels lose a mark.")],
          links: [L(16, 4, 1), L(16, 5, 4)],
          scheme: [P("Vẽ đúng các hình quạt Đi bộ 108°, Xe buýt 96°, Xe đạp 36° (sai số ± 2°)", "Draws the sectors Walk 108°, Bus 96°, Cycle 36° correctly (within ± 2°)", ["108", "96", "36", "protractor", "thước đo góc", "sector", "hình quạt"]),
            P("Ghi tên đúng cho mọi hình quạt (Walk, Bus, Cycle)", "Labels every sector correctly (Walk, Bus, Cycle)", ["label", "tên", "walk", "bus", "cycle", "đi bộ", "xe buýt", "xe đạp"])],
          answer: A("Từ cạnh cuối của phần Ô tô, đo 108° → Đi bộ; đo tiếp 96° → Xe buýt; phần còn lại 36° → Xe đạp. Ghi tên Walk, Bus, Cycle vào từng phần.",
            "From the last edge of the Car sector, measure 108° → Walk; then 96° → Bus; the 36° left over → Cycle. Write Walk, Bus and Cycle in the sectors.",
            "Bài 16.4, ý 2: mỗi hình quạt có góc vừa tính ở (a). Bài 16.5, ý 5: biểu đồ phải có tên. Mark scheme: 2 điểm khi góc đúng (± 2°) và có tên; 1 điểm nếu góc đúng mà thiếu tên, hoặc ít nhất một phần đúng có tên.",
            "Lesson 16.4, idea 2: each sector uses the angle from (a). Lesson 16.5, idea 5: a chart needs labels. Mark scheme: 2 marks for correct angles (± 2°) with labels; 1 mark for correct angles with no labels, or at least one correct labelled sector.") },
      ] },
  ] });
})();

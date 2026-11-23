// 📝 Cambridge Lower Secondary Progression Test, Mathematics Stage 8, Paper 1 (UCLES 2018, 45 marks, 55 min,
// no calculator). Real past paper: docs/exams/math8/stage8_2018_p1_qp.pdf (+ stage8_2018_ms.pdf, Paper 1 part).
// Format: EXAM_GUIDE.md. This file: questions 13–23 (part "b"). Questions 1–12 live in pt8-2018-p1-a.js.
// Key terms: glossary-pt8-2018-p1.js.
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
  // every order of a list of factors, written with ×, e.g. ["2", "7"] → ["2×7", "7×2"]
  const orders = function (list) {
    if (list.length <= 1) return [list.join("")];
    const out = [];
    list.forEach(function (f, i) {
      orders(list.slice(0, i).concat(list.slice(i + 1))).forEach(function (rest) {
        const s = f + "×" + rest;
        if (out.indexOf(s) === -1) out.push(s);
      });
    });
    return out;
  };

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "pt8-2018-p1"; });
  if (!ex) { ex = { id: "pt8-2018-p1", book: "8", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Progression Test Toán Stage 8 – Paper 1 (đề thật 2018)", "Progression Test Maths Stage 8 – Paper 1 (real paper, 2018)");
  ex.note = T("Đề thật của Cambridge: 23 câu, 45 điểm, 55 phút, KHÔNG dùng máy tính. Cần bộ dụng cụ hình học (thước kẻ…); giấy can tùy chọn.",
    "A real Cambridge paper: 23 questions, 45 marks, 55 minutes, NO calculator. You need geometrical instruments (ruler…); tracing paper is optional.");

  // ---- Redrawn figures (line drawings in currentColor so they follow the theme) ----
  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size, bold) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + (bold ? " font-weight='bold'" : "") + ">" + s + "</text>";
  };
  const sq = function (x, y, s, shade) {
    return "<rect x='" + x + "' y='" + y + "' width='" + s + "' height='" + s + "'" + (shade ? " fill='currentColor' fill-opacity='0.35'" : "") + "/>";
  };

  // Q13: 4 × 4 grid; shaded (row, column): (1,1), (1,3), (4,1), (4,2), (4,4). Rows and columns are numbered for the scheme.
  const Q13_GRID = (function () {
    const shaded = ["1,1", "1,3", "4,1", "4,2", "4,4"];
    let s = SVG0(200, 175);
    for (let r = 1; r <= 4; r++) {
      s += tx(28, 30 + r * 34, String(r), "middle", 11);
      for (let c = 1; c <= 4; c++) s += sq(40 + (c - 1) * 34, 12 + (r - 1) * 34, 34, shaded.indexOf(r + "," + c) !== -1);
    }
    for (let c = 1; c <= 4; c++) s += tx(57 + (c - 1) * 34, 166, String(c), "middle", 11);
    return s + "</svg>";
  })();

  // Q20: pattern n = a row of 2n + 1 squares with n squares hanging below the middle one (4, 7, 10 squares).
  const Q20_PATTERNS = (function () {
    const g = 18;
    let s = SVG0(420, 140);
    let x0 = 10;
    [1, 2, 3].forEach(function (n) {
      const w = 2 * n + 1;
      for (let i = 0; i < w; i++) s += sq(x0 + i * g, 8, g);
      for (let j = 1; j <= n; j++) s += sq(x0 + n * g, 8 + j * g, g);
      s += tx(x0 + w * g / 2, 108, "Pattern " + n, "middle", 12, true) + tx(x0 + w * g / 2, 126, (3 * n + 1) + " squares", "middle", 12);
      x0 += w * g + 40;
    });
    return s + "</svg>";
  })();

  ex.parts.push({ id: "b", order: 2, title: T("Câu 13–23", "Questions 13–23"), questions: [
    { id: "Q13", topic: T("Đối xứng quay và trục đối xứng trên lưới", "Rotational symmetry and a line of symmetry on a grid"),
      stim: [TXT("Lưới 4 × 4 ô vuông có 5 ô tô màu: ô 1 và ô 3 của hàng 1; ô 1, ô 2 và ô 4 của hàng 4 (hàng đánh số từ trên xuống, cột từ trái sang). Cả hai câu đều bắt đầu từ hình này.",
        "A 4 × 4 grid has 5 shaded squares: squares 1 and 3 of row 1; squares 1, 2 and 4 of row 4 (rows numbered from the top, columns from the left). Both parts start from this shape."),
        SVG(Q13_GRID, "Lưới 4 × 4 với 5 ô tô màu (số hàng bên trái, số cột bên dưới)", "The 4 × 4 grid with 5 shaded squares (row numbers on the left, column numbers below)")],
      items: [
        { id: "a", marks: 1, ask: T("Tô thêm đúng BA ô để hình có đối xứng quay bậc 4.", "Shade exactly THREE more squares so that the shape has rotational symmetry of order four."),
          think: [T("Bậc 4: quay hình một phần tư vòng (90°) quanh tâm lưới thì hình trông y hệt. Mỗi ô tô màu phải có ba 'bạn' ở ba vị trí quay của nó.", "Order 4: a quarter turn (90°) about the centre of the grid gives the same picture. Every shaded square needs its three 'partners' in the turned positions."),
            T("Bốn ô góc là một nhóm; ô 3 của hàng 1 thuộc nhóm bốn ô nằm cạnh góc. Nhóm nào còn thiếu ô?", "The four corners form one group; square 3 of row 1 belongs to a group of four squares next to the corners. Which groups are missing squares?")],
          links: [X(8, 1), L(8, 1, 0)],
          scheme: [P("Tô ba ô: hàng 1 cột 4 (góc trên bên phải), hàng 2 cột 1, hàng 3 cột 4", "Shade three squares: row 1 column 4 (top-right corner), row 2 column 1, row 3 column 4",
            ["hàng 1 cột 4", "row 1 column 4", "hàng 2 cột 1", "row 2 column 1", "hàng 3 cột 4", "row 3 column 4", "góc trên", "top right"])],
          answer: A("Tô hàng 1 cột 4, hàng 2 cột 1, hàng 3 cột 4. Khi đó có 4 ô góc và 4 ô (1,3), (3,4), (4,2), (2,1) – quay 90° mỗi nhóm trùng với chính nó.",
            "Shade row 1 column 4, row 2 column 1, row 3 column 4. Then there are the 4 corners and the 4 squares (1,3), (3,4), (4,2), (2,1) – a 90° turn maps each group onto itself.",
            "Mở rộng 8.1: đối xứng quay bậc n – quay quanh tâm một vòng thì có n vị trí trông y hệt; mỗi ô tô màu phải có ô ảnh qua mỗi lần quay cũng tô màu. Bài 8.1, ý 1: hình vuông có đối xứng quay bậc 4.",
            "Going further 8.1: rotational symmetry of order n – in one full turn about the centre it looks the same n times; every shaded square needs its turned images shaded too. Lesson 8.1, idea 1: a square has rotational symmetry of order 4.") },
        { id: "b", marks: 1, ask: T("Bắt đầu lại từ hình ban đầu: tô thêm đúng HAI ô để hình có một trục đối xứng.", "Start again from the original shape: shade exactly TWO more squares so that the shape has one line of symmetry."),
          think: [T("Thử từng trục có thể có: đường dọc giữa, đường ngang giữa, hai đường chéo. Với mỗi trục, đếm xem cần tô thêm bao nhiêu ô.", "Try each possible line: the vertical middle, the horizontal middle, the two diagonals. For each, count how many squares you would need to add."),
            T("Trục nào chỉ cần thêm đúng hai ô? Ô nằm ngay trên trục là ảnh của chính nó.", "Which line needs exactly two more squares? A square sitting on the line is its own image.")],
          links: [X(8, 1), L(14, 4, 4)],
          scheme: [P("Tô hàng 2 cột 4 và hàng 3 cột 1; trục đối xứng là đường chéo từ góc dưới bên trái lên góc trên bên phải", "Shade row 2 column 4 and row 3 column 1; the line of symmetry is the diagonal from the bottom-left corner to the top-right corner",
            ["hàng 2 cột 4", "row 2 column 4", "hàng 3 cột 1", "row 3 column 1", "đường chéo", "diagonal"])],
          answer: A("Tô hàng 2 cột 4 và hàng 3 cột 1. Trục là đường chéo từ góc dưới trái lên góc trên phải: (1,1) ↔ (4,4), (1,3) ↔ (2,4), (4,2) ↔ (3,1), còn (4,1) nằm trên trục.",
            "Shade row 2 column 4 and row 3 column 1. The line is the diagonal from bottom-left to top-right: (1,1) ↔ (4,4), (1,3) ↔ (2,4), (4,2) ↔ (3,1), and (4,1) lies on the line.",
            "Mở rộng 8.1: trục đối xứng – mỗi ô tô màu phải có ô ảnh qua trục cũng tô màu; trục có thể là đường chéo của lưới. Bài 14.4, ý 5: lật qua đường chéo thì đổi chỗ hàng và cột. Trục dọc, trục ngang hay đường chéo kia đều cần thêm 3 ô.",
            "Going further 8.1: line of symmetry – every shaded square needs its mirror image shaded; the line can be a diagonal of the grid. Lesson 14.4, idea 5: reflecting in a diagonal swaps rows and columns. The vertical, horizontal or other diagonal line would each need 3 more squares.") },
      ] },
    { id: "Q14", topic: T("Thừa số nguyên tố, ƯCLN và BCNN", "Prime factors, HCF and LCM"), items: [
      { id: "a", marks: 1, ask: T("Viết 28 thành tích các thừa số nguyên tố.", "Write 28 as a product of its prime factors."),
        think: [T("Vẽ cây thừa số: tách 28 thành tích hai số (không dùng 1), tách tiếp cho đến khi mọi đầu cành là số nguyên tố.", "Draw a factor tree: split 28 into two factors (not 1) and keep splitting until every branch ends in a prime."),
          T("Viết tất cả các đầu cành nhân với nhau. 1 không phải số nguyên tố, đừng ghi vào.", "Multiply all the branch ends together. 1 is not prime, so leave it out.")],
        links: [L(1, 1, 1), L(1, 1, 2)], fields: [txt("28 =", "2×2×7", ["2^2×7"].concat(orders(["2", "2", "7"]), orders(["2^2", "7"])))],
        answer: A("28 = 4 × 7 = 2 × 2 × 7 (= 2² × 7).", "28 = 4 × 7 = 2 × 2 × 7 (= 2² × 7).",
          "Bài 1.1, ý 2: cây thừa số tách tới khi mọi đầu cành là số nguyên tố; ý 3: viết gọn bằng số mũ. Mark scheme: phải là tích các thừa số nguyên tố; không chấp nhận 1 × 2 × 2 × 7.",
          "Lesson 1.1, idea 2: a factor tree splits until every branch is prime; idea 3: write repeats with a power. Mark scheme: it must be primes multiplied; 1 × 2 × 2 × 7 is not accepted.") },
      { id: "b", marks: 1, ask: T("Viết 210 thành tích các thừa số nguyên tố.", "Write 210 as a product of its prime factors."),
        think: [T("210 = 10 × 21. Mỗi thừa số đó lại tách được thành hai số nguyên tố.", "210 = 10 × 21. Each of those splits again into two primes."),
          T("Kiểm tra: nhân các số nguyên tố em tìm được có ra lại 210 không?", "Check: do your primes multiply back to 210?")],
        links: [L(1, 1, 1), L(1, 1, 0)], fields: [txt("210 =", "2×3×5×7", orders(["2", "3", "5", "7"]))],
        answer: A("210 = 10 × 21 = 2 × 5 × 3 × 7 = 2 × 3 × 5 × 7 .", "210 = 10 × 21 = 2 × 5 × 3 × 7 = 2 × 3 × 5 × 7 .",
          "Bài 1.1, ý 1–2: mọi số lớn hơn 1 viết được thành tích các số nguyên tố; cây thừa số giúp tìm chúng. Thứ tự các thừa số không quan trọng.",
          "Lesson 1.1, ideas 1–2: every number above 1 is a product of primes; a factor tree finds them. The order of the factors does not matter.") },
      { id: "c", marks: 1, ask: T("Tìm ƯCLN (ước chung lớn nhất) của 28 và 210.", "Find the highest common factor of 28 and 210."),
        think: [T("Đặt hai cách phân tích ở (a) và (b) cạnh nhau. Những thừa số nguyên tố nào có mặt ở CẢ HAI?", "Put your answers to (a) and (b) side by side. Which primes appear in BOTH?"),
          T("ƯCLN: lấy các thừa số chung, mỗi thừa số với số mũ NHỎ hơn, rồi nhân lại.", "HCF: take the common primes, each with the SMALLER power, and multiply them.")],
        links: [L(1, 1, 3)], fields: [num("ƯCLN / HCF", 14)],
        answer: A("Thừa số chung: một số 2 và số 7 → ƯCLN = 2 × 7 = 14 .", "Common primes: one 2 and the 7 → HCF = 2 × 7 = 14 .",
          "Bài 1.1, ý 4: ƯCLN lấy các thừa số nguyên tố chung với số mũ nhỏ nhất (2¹ chứ không phải 2²).",
          "Lesson 1.1, idea 4: the HCF takes the common prime factors with the smallest power (2¹, not 2²).") },
      { id: "d", marks: 1, ask: T("Tìm BCNN (bội chung nhỏ nhất) của 28 và 210.", "Find the lowest common multiple of 28 and 210."),
        think: [T("BCNN: lấy MỌI thừa số nguyên tố có mặt ở một trong hai số, mỗi thừa số với số mũ LỚN hơn.", "LCM: take EVERY prime that appears in either number, each with the BIGGER power."),
          T("Kiểm tra: kết quả phải chia hết cho cả 28 và 210.", "Check: your answer must divide exactly by both 28 and 210.")],
        links: [L(1, 1, 3)], fields: [num("BCNN / LCM", 420)],
        answer: A("2² × 3 × 5 × 7 = 4 × 105 = 420 (= 210 × 2 = 28 × 15).", "2² × 3 × 5 × 7 = 4 × 105 = 420 (= 210 × 2 = 28 × 15).",
          "Bài 1.1, ý 4: BCNN lấy mọi thừa số nguyên tố với số mũ lớn nhất – ở đây 2², 3, 5, 7.",
          "Lesson 1.1, idea 4: the LCM takes every prime factor with the biggest power – here 2², 3, 5, 7.") },
    ] },
    { id: "Q15", topic: T("Lũy thừa: bình phương trừ lập phương", "Powers: a square minus a cube"), items: [
      { id: "a", marks: 1, ask: T("Tính 15² − 5³.", "Work out 15² − 5³."),
        think: [T("15² là 15 × 15; 5³ là 5 × 5 × 5 (không phải 15 × 2 hay 5 × 3).", "15² is 15 × 15; 5³ is 5 × 5 × 5 (not 15 × 2 or 5 × 3)."),
          T("Tính hai lũy thừa trước, rồi mới trừ.", "Work out both powers first, then subtract.")],
        links: [L(1, 4, 0), L(4, 4, 0)], fields: [num("=", 100)],
        answer: A("15² = 225; 5³ = 125; 225 − 125 = 100 .", "15² = 225; 5³ = 125; 225 − 125 = 100 .",
          "Bài 1.4, ý 1: aⁿ là tích của n thừa số a. Thứ tự phép tính: lũy thừa trước, trừ sau.",
          "Lesson 1.4, idea 1: aⁿ means n copies of a multiplied. Order of operations: powers before subtraction.") },
    ] },
    { id: "Q16", topic: T("Thay số âm vào biểu thức có bình phương", "Substituting a negative number into a squared term"), items: [
      { id: "a", marks: 1, ask: T("Thay số x = −5 để tìm giá trị của 4x² + 3.", "Substitute x = −5 to find the value of 4x² + 3."),
        think: [T("Bình phương làm trước: (−5)² bằng bao nhiêu? Âm nhân âm ra dương.", "The square comes first: what is (−5)²? A negative times a negative is positive."),
          T("4x² nghĩa là 4 × (x²), KHÔNG phải (4x)². Rồi cộng 3.", "4x² means 4 × (x²), NOT (4x)². Then add 3.")],
        links: [L(2, 2, 1), L(2, 2, 0)], fields: [num("=", 103)],
        answer: A("(−5)² = 25; 4 × 25 = 100; 100 + 3 = 103 .", "(−5)² = 25; 4 × 25 = 100; 100 + 3 = 103 .",
          "Bài 2.2, ý 2: cẩn thận với số âm – (−3)² = 9; lũy thừa chỉ áp vào x chứ không áp vào hệ số 4. Ý 1: làm theo thứ tự lũy thừa, nhân, cộng.",
          "Lesson 2.2, idea 2: care with negatives – (−3)² = 9; the power acts on x only, not on the 4. Idea 1: follow the order power, multiply, add.") },
    ] },
    { id: "Q17", topic: T("Chia cho một số thập phân", "Dividing by a decimal"), items: [
      { id: "a", marks: 1, ask: T("Tính 4,3 ÷ 0,5.", "Work out 4.3 ÷ 0.5."),
        think: [T("Nhân cả hai số với 10 để số chia thành số nguyên: 43 ÷ 5.", "Multiply both numbers by 10 so you divide by a whole number: 43 ÷ 5."),
          T("Hoặc: chia cho 0,5 (một nửa) giống nhân với 2.", "Or: dividing by 0.5 (a half) is the same as multiplying by 2.")],
        links: [L(4, 3, 0), L(4, 3, 1)], fields: [num("=", 8.6)],
        answer: A("4,3 ÷ 0,5 = 43 ÷ 5 = 8.6 (= 4,3 × 2).", "4.3 ÷ 0.5 = 43 ÷ 5 = 8.6 (= 4.3 × 2).",
          "Bài 4.3, ý 1–2: nhân cả số bị chia và số chia với 10 để mẫu thành số nguyên, thương không đổi. Mark scheme chấp nhận 8 3/5.",
          "Lesson 4.3, ideas 1–2: multiply both numbers by 10 so the divisor is whole; the answer does not change. The mark scheme accepts 8 3/5.") },
      { id: "b", marks: 1, ask: T("Tính 5,4 ÷ 0,03.", "Work out 5.4 ÷ 0.03."),
        think: [T("0,03 có 2 chữ số thập phân: nhân cả hai số với 100.", "0.03 has 2 decimal places: multiply both numbers by 100."),
          T("Ước lượng: chia cho một số rất nhỏ thì kết quả lớn hơn hay nhỏ hơn 5,4?", "Estimate: dividing by a very small number gives more or less than 5.4?")],
        links: [L(4, 3, 0), L(4, 3, 3)], fields: [num("=", 180)],
        answer: A("5,4 ÷ 0,03 = 540 ÷ 3 = 180 . Kiểm tra: 180 × 0,03 = 5,4.", "5.4 ÷ 0.03 = 540 ÷ 3 = 180 . Check: 180 × 0.03 = 5.4.",
          "Bài 4.3, ý 1: nhân cả hai số với 100 để số chia thành số nguyên. Ý 4: kiểm tra bằng phép tính ngược.",
          "Lesson 4.3, idea 1: multiply both by 100 so the divisor is a whole number. Idea 4: check with the inverse operation.") },
    ] },
    { id: "Q18", topic: T("Nhận ra tứ giác qua đường chéo và cạnh", "Identifying a quadrilateral from its diagonals and sides"),
      stim: [TXT("Một tứ giác có CẢ HAI tính chất: hai đường chéo cắt nhau vuông góc; các cạnh KHÔNG bằng nhau hết. Nó là một trong năm hình: hình vuông, hình chữ nhật, hình bình hành, hình thoi, hình diều.",
        "A quadrilateral has BOTH properties: the diagonals cross at right angles (perpendicular); the sides are NOT all the same length. It is one of five shapes: square, rectangle, parallelogram, rhombus, kite.")],
      items: [
        { id: "a", marks: 1, ask: T("Đó là hình nào?", "Which shape is it?"),
          think: [T("Loại các hình có đường chéo KHÔNG vuông góc (nói chung).", "Cross out the shapes whose diagonals are NOT (in general) perpendicular."),
            T("Trong các hình còn lại, hình nào có bốn cạnh bằng nhau? Loại nó đi.", "Of the shapes left, which have four equal sides? Cross those out too.")],
          links: [X(8, 1), L(8, 1, 3)],
          fields: [mc("Tứ giác / Quadrilateral", [T("Hình vuông", "Square"), T("Hình chữ nhật", "Rectangle"), T("Hình bình hành", "Parallelogram"), T("Hình thoi", "Rhombus"), T("Hình diều", "Kite")], 4)],
          answer: A("Hình vuông, hình thoi và hình diều có đường chéo vuông góc; hình vuông và hình thoi có 4 cạnh bằng nhau. Còn lại: hình diều.",
            "The square, rhombus and kite have perpendicular diagonals; the square and rhombus have 4 equal sides. That leaves the kite.",
            "Mở rộng 8.1: hình vuông và hình thoi có đường chéo vuông góc; hình chữ nhật, hình bình hành nói chung thì không; đường chéo của hình diều cũng vuông góc. Bài 8.1, ý 4: hình diều có hai cặp cạnh kề bằng nhau, không phải cả bốn cạnh.",
            "Going further 8.1: a square and a rhombus have perpendicular diagonals; a rectangle or a parallelogram in general does not; a kite's diagonals are perpendicular too. Lesson 8.1, idea 4: a kite has two pairs of equal adjacent sides, not four equal sides.") },
      ] },
    { id: "Q19", topic: T("Dùng một phép nhân đã biết (tính chất phân phối)", "Using a known product (the distributive law)"),
      stim: [TXT("Cho biết: 28 × 67 = 1876.", "You are given: 28 × 67 = 1876.")],
      items: [
        { id: "a", marks: 1, ask: T("Dùng điều đã biết để tính 28 × 68 (gợi ý: tính chất phân phối).", "Use the fact to work out 28 × 68 (hint: the distributive law)."),
          think: [T("68 = 67 + 1. Vậy 28 × 68 nhiều hơn 28 × 67 bao nhiêu nhóm 28?", "68 = 67 + 1. So 28 × 68 is how many more 28s than 28 × 67?")],
          links: [L(2, 3, 0), L(4, 4, 1)], fields: [num("28 × 68 =", 1904)],
          answer: A("28 × 68 = 28 × 67 + 28 = 1876 + 28 = 1904 .", "28 × 68 = 28 × 67 + 28 = 1876 + 28 = 1904 .",
            "Bài 2.3, ý 1: nhân với một tổng là nhân với từng số hạng: 28 × (67 + 1) = 28 × 67 + 28 × 1. Bài 4.4, ý 2 dùng cùng ý tưởng (28 × 0,9 = 28 − 2,8).",
            "Lesson 2.3, idea 1: multiplying a sum means multiplying each term: 28 × (67 + 1) = 28 × 67 + 28 × 1. Lesson 4.4, idea 2 uses the same idea (28 × 0.9 = 28 − 2.8).") },
        { id: "b", marks: 1, ask: T("Dùng điều đã biết để tính 14 × 67.", "Use the fact to work out 14 × 67."),
          think: [T("14 so với 28 thế nào? Nếu một thừa số giảm một nửa thì tích thay đổi ra sao?", "How does 14 compare with 28? If one factor is halved, what happens to the product?")],
          links: [L(4, 2, 3), L(4, 4, 2)], fields: [num("14 × 67 =", 938)],
          answer: A("14 là một nửa của 28, nên 14 × 67 = 1876 ÷ 2 = 938 .", "14 is half of 28, so 14 × 67 = 1876 ÷ 2 = 938 .",
            "Bài 4.2, ý 4: biết một tích thì suy ra tích liên quan bằng cách so các thừa số. Bài 4.4, ý 3: sắp xếp và tách thừa số để tính nhẩm.",
            "Lesson 4.2, idea 4: from a known product, work out a related one by comparing the factors. Lesson 4.4, idea 3: rearrange and split factors to calculate mentally.") },
      ] },
    { id: "Q20", topic: T("Dãy hình: biểu thức cho hình thứ n", "Sequence of patterns: an expression for pattern n"),
      stim: [TXT("Ba hình đầu của một dãy được ghép từ các ô vuông: mỗi hình có một hàng ngang và một cột treo dưới ô giữa. Hình 1 có 4 ô, hình 2 có 7 ô, hình 3 có 10 ô.",
        "The first three patterns of a sequence are made of squares: each has a row with a column hanging below its middle square. Pattern 1 has 4 squares, pattern 2 has 7, pattern 3 has 10."),
        SVG(Q20_PATTERNS, "Hình 1, 2, 3 của dãy (4, 7, 10 ô vuông)", "Patterns 1, 2, 3 of the sequence (4, 7, 10 squares)")],
      items: [
        { id: "a", marks: 2, ask: T("Viết một biểu thức cho số ô vuông của hình thứ n.", "Write an expression for the number of squares in the nth pattern."),
          think: [T("Mỗi hình sau nhiều hơn hình trước bao nhiêu ô? Mức tăng đó là hệ số đứng trước n.", "How many more squares does each pattern have than the one before? That step is the number in front of n."),
            T("Lập bảng: vị trí, số ô, (mức tăng × vị trí). Cần cộng hay trừ bao nhiêu để khớp với số ô? Thử lại với hình 3.", "Make a table: position, squares, (step × position). What must you add or take away to match? Check with pattern 3.")],
          links: [L(9, 2, 2), L(9, 2, 3), L(9, 3, 2)], fields: [txt("Số ô / Squares =", "3n+1", ["1+3n", "n+n+n+1", "3×n+1", "1+3×n", "n×3+1"])],
          answer: A("Mỗi bước thêm 3 ô → 3n; hình 1: 3 × 1 = 3, cần thêm 1 để được 4. Biểu thức: 3n + 1 (thử hình 3: 9 + 1 = 10).",
            "Each step adds 3 squares → 3n; pattern 1: 3 × 1 = 3, add 1 to get 4. Expression: 3n + 1 (check pattern 3: 9 + 1 = 10).",
            "Bài 9.2, ý 3–4: mức tăng mỗi bước là hệ số của vị trí; lập bảng rồi cộng/trừ cho khớp. Bài 9.3, ý 3 viết thành số hạng tổng quát. Hình vẽ cũng cho thấy: n ô mỗi bên + n ô treo + 1 ô giữa. Mark scheme: 1 điểm nếu có 3n.",
            "Lesson 9.2, ideas 3–4: the step is the multiple of the position; use a table and add or take away to match. Lesson 9.3, idea 3 writes it as the nth term. The picture shows it too: n squares on each side + n hanging + 1 in the middle. Mark scheme: 1 mark for 3n seen.") },
      ] },
    { id: "Q21", topic: T("Đổi phân số thành số thập phân vô hạn tuần hoàn", "Changing a fraction to a recurring decimal"), items: [
      { id: "a", marks: 2, ask: T("Đổi 5/12 thành số thập phân vô hạn tuần hoàn.", "Change 5/12 into a recurring decimal."),
        think: [T("Chia tử cho mẫu: 5 ÷ 12. Viết 5 thành 5,0000… rồi chia từng bước (short division).", "Divide the top by the bottom: 5 ÷ 12. Write 5 as 5.0000… and divide step by step (short division)."),
          T("Khi số dư lặp lại thì chữ số của thương cũng lặp lại mãi. Chữ số nào lặp? Chỉ rõ nó (dấu chấm trên đầu hoặc ngoặc).", "When a remainder comes back, the digits repeat for ever. Which digit repeats? Show it (a dot above it or brackets).")],
        links: [L(7, 1, 0), L(7, 1, 1), L(7, 1, 2)],
        fields: [txt("Số thập phân / Decimal (ví dụ / e.g. 1/6 = 0.1(6) = 0.1666...)", "0.41(6)",
          ["0,41(6)", "0.4166...", "0,4166...", "0.41666...", "0,41666...", "0.4166…", "0,4166…", "0.41666…", "0,41666…", "0.416 (6 recurring)", "0.416 (6 lặp lại)"])],
        answer: A("5 ÷ 12: 50 ÷ 12 = 4 dư 2; 20 ÷ 12 = 1 dư 8; 80 ÷ 12 = 6 dư 8; dư 8 lặp lại nên 6 lặp mãi (đặt dấu chấm trên chữ số 6): 5/12 = 0,41666… = 0.41(6)",
          "5 ÷ 12: 50 ÷ 12 = 4 r 2; 20 ÷ 12 = 1 r 8; 80 ÷ 12 = 6 r 8; remainder 8 keeps coming back, so 6 repeats: 5/12 = 0.41666… = 0.41(6) (a dot over the 6).",
          "Bài 7.1, ý 1: chia tử cho mẫu; ý 2: nhóm chữ số lặp mãi là số thập phân vô hạn tuần hoàn; ý 3: viết phần lặp trong ngoặc như 11/12 = 0.91(6) hoặc chấm trên chữ số. Mark scheme: 1 điểm cho 0,416 hoặc 0,41 / 0,42 (làm tròn hay cắt bớt ≥ 2 chữ số có nghĩa) nếu không chỉ rõ chữ số lặp.",
          "Lesson 7.1, idea 1: divide the top by the bottom; idea 2: digits repeating for ever make a recurring decimal; idea 3: show the repeat in brackets like 11/12 = 0.91(6) or with a dot. Mark scheme: 1 mark for 0.416, 0.41 or 0.42 (rounded or cut to 2 or more significant figures) when the repeat is not shown.") },
    ] },
    { id: "Q22", topic: T("Viết một độ dài thành phân số của độ dài khác", "One length as a fraction of another"), items: [
      { id: "a", marks: 2, ask: T("Điền một phân số ở dạng tối giản: 200 m là … của 5 ki-lô-mét.", "Fill in a fraction in its simplest form: 200 m is … of 5 kilometres."),
        think: [T("Hai độ dài phải cùng đơn vị: 5 km bằng bao nhiêu mét?", "Both lengths must be in the same unit: how many metres is 5 km?"),
          T("Viết phân số (phần nhỏ)/(cả độ dài), rồi chia cả tử và mẫu cho ƯCLN đến khi không rút gọn được nữa.", "Write (the part)/(the whole length), then divide top and bottom by the HCF until it cannot be simplified.")],
        links: [L(4, 1, 3), X(7, 2), L(12, 1, 1)], fields: [txt("Phân số / Fraction", "1/25")],
        answer: A("5 km = 5000 m; 200/5000 = 2/50 = 1/25 .", "5 km = 5000 m; 200/5000 = 2/50 = 1/25 .",
          "Bài 4.1, ý 4 (và 12.1, ý 2): đổi về cùng đơn vị trước, 1000 m = 1 km. Mở rộng 7.2: rút gọn phân số bằng cách chia cả tử và mẫu cho ƯCLN (200). Mark scheme: 1 điểm cho 200/5000 hoặc một phân số bằng nó chưa tối giản.",
          "Lesson 4.1, idea 4 (and 12.1, idea 2): change to the same unit first, 1000 m = 1 km. Going further 7.2: simplify by dividing top and bottom by the HCF (200). Mark scheme: 1 mark for 200/5000 or an equal fraction not yet in simplest form.") },
    ] },
    { id: "Q23", topic: T("Trừ hai hỗn số", "Subtracting mixed numbers"), items: [
      { id: "a", marks: 2, ask: T("Tính 3 2/7 − 1 1/2 (hai hỗn số).", "Work out 3 2/7 − 1 1/2 (two mixed numbers)."),
        think: [T("Đổi mỗi hỗn số thành phân số: 3 2/7 = ?/7 và 1 1/2 = ?/2.", "Change each mixed number to a fraction: 3 2/7 = ?/7 and 1 1/2 = ?/2."),
          T("Quy đồng mẫu (7 và 2 có mẫu chung nhỏ nhất là bao nhiêu?), trừ tử số, rồi đổi lại thành hỗn số.", "Use a common denominator (what is the smallest one for 7 and 2?), subtract the tops, then change back to a mixed number."),
          T("Ước lượng: khoảng 3,3 − 1,5 ≈ 1,8 – kết quả có gần như vậy không?", "Estimate: about 3.3 − 1.5 ≈ 1.8 – is your answer close?")],
        links: [L(7, 3, 1), L(7, 3, 0), L(7, 3, 3)], fields: [txt("=", "1 11/14", ["25/14"])],
        answer: A("23/7 − 3/2 = 46/14 − 21/14 = 25/14 = 1 11/14 .", "23/7 − 3/2 = 46/14 − 21/14 = 25/14 = 1 11/14 .",
          "Bài 7.3, ý 1: chỉ trừ được khi cùng mẫu – quy đồng trước; ý 2: đổi hỗn số thành phân số, trừ, rồi đổi lại; ý 4: ước lượng để kiểm tra. Mark scheme: 1 điểm khi có hai phân số đúng với cùng mẫu (46/14 và 21/14). Cách khác: 3 − 1 = 2 và 2/7 − 1/2 = −3/14, nên 2 − 3/14.",
          "Lesson 7.3, idea 1: you can only subtract with the same denominator – find a common one first; idea 2: change to improper fractions, subtract, change back; idea 4: estimate to check. Mark scheme: 1 mark for two correct fractions with a common denominator (46/14 and 21/14). Another way: 3 − 1 = 2 and 2/7 − 1/2 = −3/14, so 2 − 3/14.") },
    ] },
  ] });
})();

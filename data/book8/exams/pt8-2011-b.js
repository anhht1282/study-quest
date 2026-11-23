// 📝 Progression Test Mathematics Stage 8, Paper 1 (UCLES 2011) – questions 13–24 (part "b").
// Questions 1–12 and the paper header live in pt8-2011-a.js. Format: EXAM_GUIDE.md.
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
  const PAIRS = ["A, B", "A, C", "A, D", "A, E", "B, C", "B, D", "B, E", "C, D", "C, E", "D, E"];
  const TICK = ["✓", "✗"];

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "pt8-2011"; });
  if (!ex) { ex = { id: "pt8-2011", book: "8", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Progression Test Toán Stage 8 – Paper 1 (đề thật 2011)", "Progression Test Maths Stage 8 – Paper 1 (real paper, 2011)");
  ex.note = T("Đề thật của Cambridge: 24 câu, 45 điểm, 55 phút, không dùng máy tính. Cần thước kẻ, compa và giấy can.",
    "A real Cambridge paper: 24 questions, 45 marks, 55 minutes, no calculator. You need a ruler, compasses and tracing paper.");

  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + ">" + s + "</text>";
  };
  const frac = function (x, y, a, b, size) {
    return tx(x, y - 4, a, "middle", size) + "<path d='M" + (x - 8) + " " + y + " h16'/>" + tx(x, y + 14, b, "middle", size);
  };

  // Q16: four dominoes in a row, the third is blank
  const domino = function (x, left, right) {
    return "<rect x='" + x + "' y='10' width='90' height='44'/><path d='M" + (x + 45) + " 10 v44'/>" + left(x + 22) + right(x + 67);
  };
  const pct = function (s) { return function (cx) { return tx(cx, 37, s, "middle", 13); }; };
  const fr = function (a, b) { return function (cx) { return frac(cx, 32, a, b, 12); }; };
  const none = function () { return ""; };
  const Q16_DOM = SVG0(400, 64) + domino(5, pct("30%"), fr("1", "2")) + domino(105, pct("50%"), fr("3", "5")) +
    domino(205, none, none) + domino(305, pct("12½%"), fr("2", "3")) + "</svg>";

  // Q18: a 4 × 4 grid, rows A–D (top to bottom), columns 1–4; shaded A1, A4, B2, B4, D1, D4
  const Q18_GRID = (function () {
    const shaded = { A1: 1, A4: 1, B2: 1, B4: 1, D1: 1, D4: 1 };
    let s = SVG0(170, 170);
    ["A", "B", "C", "D"].forEach(function (r, i) {
      s += tx(18, 52 + i * 34, r, "middle", 13);
      [1, 2, 3, 4].forEach(function (c, j) {
        s += "<rect x='" + (32 + j * 34) + "' y='" + (30 + i * 34) + "' width='34' height='34'" + (shaded[r + c] ? " fill='currentColor'" : "") + "/>";
      });
    });
    [1, 2, 3, 4].forEach(function (c, j) { s += tx(49 + j * 34, 22, String(c), "middle", 13); });
    return s + "</svg>";
  })();

  const Q21_ANGLE = SVG0(260, 200) + "<path d='M30 140 L190 10 M30 140 L240 180'/><path d='M60 116 A38 38 0 0 1 67 147'/>" + "</svg>";

  // Q22: shape A = 3 × 3 squares with a diamond across the top-left 2 × 2 block and half of the bottom-right square;
  // shape B = 3 × 2 squares with the middle column shaded
  const Q22_SHAPES = (function () {
    let s = SVG0(330, 140);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) s += "<rect x='" + (20 + c * 30) + "' y='" + (30 + r * 30) + "' width='30' height='30'/>";
    s += "<polygon points='50,30 80,60 50,90 20,60' fill='currentColor'/><polygon points='110,120 110,90 80,120' fill='currentColor'/>";
    s += tx(65, 20, "A", "middle", 14);
    for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) s += "<rect x='" + (200 + c * 30) + "' y='" + (45 + r * 30) + "' width='30' height='30'" + (c === 1 ? " fill='currentColor'" : "") + "/>";
    s += tx(245, 20, "B", "middle", 14);
    return s + "</svg>";
  })();

  ex.parts.push({ id: "b", order: 2, title: T("Câu 13–24", "Questions 13–24"), questions: [
    { id: "Q13", topic: T("Thay số vào biểu thức", "Substitute into expressions"),
      stim: [{ type: "table", caption: T("Năm thẻ biểu thức", "Five expression cards"), head: ["A", "B", "C", "D", "E"], rows: [["p − q", "p + q", "p²", "2p", "q² + 1"]] }],
      items: [
        { id: "a", marks: 1, ask: T("Hai thẻ nào có cùng giá trị khi thay số p = 3 và q = −1?", "Substitute p = 3 and q = −1. Which two cards have the same value?"),
          think: [T("Tính từng thẻ một, cẩn thận với q âm: trừ một số âm là cộng.", "Work out every card; take care with negative q: subtracting a negative means adding."),
            T("(−1)² bằng bao nhiêu? Bình phương số âm cho số dương.", "What is (−1)²? Squaring a negative gives a positive.")],
          links: [L(2, 2, 0), L(2, 2, 1)], fields: [mc("Hai thẻ / Two cards", PAIRS, 6)],
          answer: A("A = 3 − (−1) = 4; B = 3 + (−1) = 2; C = 9; D = 6; E = 1 + 1 = 2. Vậy B và E.", "A = 3 − (−1) = 4; B = 3 + (−1) = 2; C = 9; D = 6; E = 1 + 1 = 2. So B and E.",
            "Bài 2.2, ý 1–2: thay chữ bằng số, theo đúng thứ tự phép tính và chú ý dấu âm.", "Lesson 2.2, ideas 1–2: replace letters by numbers, keep the order of operations, watch the minus signs.") },
        { id: "b", marks: 1, ask: T("Hai thẻ nào LUÔN bằng nhau khi p = q?", "Which two cards always have the same value when p = q?"),
          think: [T("Thay q bằng p trong mọi thẻ, rồi rút gọn.", "Replace q by p in every card, then simplify."),
            T("Thử với một số cụ thể (ví dụ p = q = 5) rồi thử thêm số khác để chắc chắn.", "Try one number (say p = q = 5), then another to be sure.")],
          links: [L(2, 1, 4)], fields: [mc("Hai thẻ / Two cards", PAIRS, 5)],
          answer: A("Khi q = p: A = 0, B = p + p = 2p, C = p², D = 2p, E = p² + 1. Vậy B và D.", "When q = p: A = 0, B = p + p = 2p, C = p², D = 2p, E = p² + 1. So B and D.",
            "Bài 2.1, ý 5: hai biểu thức tương đương khi luôn cho cùng giá trị – p + p luôn bằng 2p.", "Lesson 2.1, idea 5: two expressions are equivalent when they always give the same value – p + p is always 2p.") },
      ] },
    { id: "Q14", topic: T("Phần trăm tăng", "Percentage increase"),
      stim: [TXT("Kumar đo chiều cao một cái cây. Đầu tuần thứ nhất cây cao 36 mm. Một tuần sau cây cao 63 mm.", "Kumar measures a plant. At the start of week 1 it is 36 mm tall. A week later it is 63 mm.")],
      items: [
        { id: "a", marks: 2, ask: T("Tính phần trăm tăng chiều cao của cây.", "Work out the percentage increase in the plant's height."),
          think: [T("Cây cao thêm bao nhiêu mm?", "How many mm did it grow?"),
            T("Phần trăm tăng = phần tăng ÷ giá trị CŨ × 100%. Giá trị cũ là số nào?", "Percentage increase = increase ÷ ORIGINAL value × 100%. Which value is the original?"),
            T("Rút gọn phân số trước khi nhân 100 (cả hai số chia hết cho 9).", "Simplify the fraction before × 100 (both numbers divide by 9).")],
          links: [L(10, 1, 0), L(10, 1, 2)], fields: [num("%", 75, 0, "%")],
          answer: A("Tăng 63 − 36 = 27 mm; 27/36 = 3/4; 3/4 × 100% = 75 %", "Increase 63 − 36 = 27 mm; 27/36 = 3/4; 3/4 × 100% = 75 %",
            "Bài 10.1, ý 1 và 3: phần trăm thay đổi = thay đổi ÷ giá trị cũ × 100%, giá trị gốc là mẫu số.", "Lesson 10.1, ideas 1 and 3: percentage change = change ÷ original × 100%, the original is the denominator.") },
      ] },
    { id: "Q15", topic: T("Trung điểm của đoạn thẳng", "Midpoint of a line segment"),
      stim: [TXT("Trung điểm của đoạn thẳng AB là (5, 7). Điểm A là (3, 5).", "The midpoint of the line AB is (5, 7). A is the point (3, 5).")],
      items: [
        { id: "a", marks: 2, ask: T("Tìm tọa độ điểm B.", "Work out the coordinates of B."),
          think: [T("Từ A đến trung điểm, x tăng bao nhiêu và y tăng bao nhiêu?", "From A to the midpoint, how much do x and y go up?"),
            T("Từ trung điểm đến B phải đi thêm đúng một bước như vậy nữa.", "From the midpoint to B you take exactly the same step again.")],
          links: [L(14, 2, 2), L(14, 2, 1)], fields: [num("x", 7), num("y", 9)],
          answer: A("x: 3 → 5 (+2) → 7 ; y: 5 → 7 (+2) → 9 . B = (7, 9) (hay 2 × 5 − 3 = 7 ; 2 × 7 − 5 = 9 ).", "x: 3 → 5 (+2) → 7 ; y: 5 → 7 (+2) → 9 . B = (7, 9) (or 2 × 5 − 3 = 7 ; 2 × 7 − 5 = 9 ).",
            "Bài 14.2, ý 3: biết trung điểm M và đầu mút A thì B = 2M − A cho từng tọa độ.", "Lesson 14.2, idea 3: knowing the midpoint M and one end A, B = 2M − A for each coordinate.") },
      ] },
    { id: "Q16", topic: T("Phân số và tỉ lệ phần trăm (domino)", "Fractions and percentages (dominoes)"),
      stim: [TXT("Mỗi quân domino có một tỉ lệ phần trăm (bên trái) và một phân số (bên phải). Các quân được nối sao cho phân số của quân này chạm vào tỉ lệ phần trăm bằng nó ở quân sau: 1/2 chạm 50%.",
        "Each domino has a percentage (left) and a fraction (right). They are joined so that a fraction touches the equal percentage on the next domino: 1/2 touches 50%."),
        SVG(Q16_DOM, "Bốn quân domino nối nhau, quân thứ ba để trống", "Four dominoes joined, the third one blank")],
      items: [
        { id: "a", marks: 2, ask: T("Điền tỉ lệ phần trăm và phân số còn thiếu trên quân domino trống.", "Write the percentage and the fraction needed on the blank domino."),
          think: [T("Bên trái quân trống chạm vào phân số 3/5 của quân trước. 3/5 bằng bao nhiêu phần trăm?", "The blank's left half touches 3/5 on the domino before. What percentage equals 3/5?"),
            T("Bên phải quân trống chạm vào 12½% của quân sau. 12½% = 12,5/100: rút gọn phân số này.", "Its right half touches 12½% on the next domino. 12½% = 12.5/100: simplify this fraction."),
            T("Mẹo: 12½% là một nửa của 25%. 25% là phân số nào?", "Tip: 12½% is half of 25%. Which fraction is 25%?")],
          links: [X(7, 2)], fields: [num("%", 60, 0, "%"), num("Phân số / Fraction", 0.125)],
          answer: A("3/5 = 60 % nên bên trái ghi 60% ; 12½% = 12,5/100 = 1/8 (= 0.125 ) nên bên phải ghi 1/8.", "3/5 = 60 % so the left half is 60% ; 12½% = 12.5/100 = 1/8 (= 0.125 ) so the right half is 1/8.",
            "Mở rộng 7.2, ý 3: phần trăm là phân số có mẫu 100; 25% = 1/4 nên một nửa của nó là 1/8.", "Going further 7.2, idea 3: a percentage is a fraction out of 100; 25% = 1/4 so half of it is 1/8.") },
      ] },
    { id: "Q17", topic: T("Phép tính tương đương với số thập phân", "Equivalent calculations with decimals"), items: [
      { id: "a", marks: 1, ask: T("Điền số: 3,24 ÷ 0,4 = 3,24 × □ ÷ 4.", "Fill in: 3.24 ÷ 0.4 = 3.24 × □ ÷ 4."),
        think: [T("Viết 0,4 thành phép chia: 0,4 = 4 ÷ ?", "Write 0.4 as a division: 0.4 = 4 ÷ ?"),
          T("Chia cho (4 ÷ k) giống như nhân với k rồi chia cho 4.", "Dividing by (4 ÷ k) is the same as multiplying by k and dividing by 4.")],
        links: [L(3, 1, 4), L(3, 1, 2)], fields: [num("□", 10)],
        answer: A("0,4 = 4 ÷ 10 nên ÷ 0,4 = × 10 ÷ 4 ; □ = 10 (kiểm tra: 32,4 ÷ 4 = 8,1).", "0.4 = 4 ÷ 10 , so ÷ 0.4 = × 10 ÷ 4 ; □ = 10 (check: 32.4 ÷ 4 = 8.1).",
          "Bài 3.1, ý 5: phép tính tương đương – nhân cả hai số với cùng một số để chia cho số nguyên.", "Lesson 3.1, idea 5: equivalent calculations – scale both numbers so you divide by a whole number.") },
      { id: "b", marks: 1, ask: T("Điền số: 87,9 × □ = 87,9 × 3 ÷ 100.", "Fill in: 87.9 × □ = 87.9 × 3 ÷ 100."),
        think: [T("Nhân 3 rồi chia 100 giống nhân với MỘT số duy nhất. Số đó là 3 ÷ 100.", "× 3 then ÷ 100 is the same as multiplying by ONE number: 3 ÷ 100."),
          T("3 phần trăm viết dưới dạng số thập phân là gì?", "What is three hundredths as a decimal?")],
        links: [L(3, 1, 1)], fields: [num("□", 0.03)],
        answer: A("× 3 ÷ 100 = × 3/100 = × 0.03 ; □ = 0.03 (hoặc 3/100).", "× 3 ÷ 100 = × 3/100 = × 0.03 ; □ = 0.03 (or 3/100).",
          "Bài 3.1, ý 2: chia 100 giống nhân 0,01; nên × 3 ÷ 100 = × 3 × 0,01 = × 0,03.", "Lesson 3.1, idea 2: ÷ 100 is the same as × 0.01, so × 3 ÷ 100 = × 3 × 0.01 = × 0.03.") },
    ] },
    { id: "Q18", topic: T("Trục đối xứng và đối xứng quay", "Line symmetry and rotational symmetry"),
      stim: [SVG(Q18_GRID, "Lưới 4 × 4: hàng A–D (trên xuống), cột 1–4 (trái sang phải). Ô tô đen: A1, A4, B2, B4, D1, D4.",
        "4 × 4 grid: rows A–D (top to bottom), columns 1–4 (left to right). Shaded: A1, A4, B2, B4, D1, D4."),
        TXT("Đề in hai lưới giống hệt nhau, mỗi phần (a), (b) dùng một lưới. Ghi ô bằng chữ hàng + số cột, ví dụ B3.", "The paper prints two identical grids, one for (a) and one for (b). Name a square by row letter + column number, e.g. B3.")],
      items: [
        { id: "a", marks: 1, ask: T("Tô thêm MỘT ô để hình có đúng một trục đối xứng. Ô nào?", "Shade ONE more square so the shape has one line of symmetry. Which square?"),
          think: [T("Trục đối xứng có thể là đường chéo của lưới. Thử đường chéo từ góc A1 đến góc D4.", "The line can be a diagonal of the grid. Try the diagonal from corner A1 to corner D4."),
            T("Lật từng ô đen qua đường chéo đó: ô nào có ảnh bị trắng?", "Reflect each shaded square in that diagonal: which one's image is still white?")],
          links: [X(8, 1), L(14, 4, 1)], fields: [txt("Ô / Square", "D2", ["2D"])],
          answer: A("D2 : trục là đường chéo A1–D4; ảnh của B4 qua trục là D2 .", "D2 : the line is the diagonal A1–D4; the image of B4 in it is D2 .",
            "Mở rộng 8.1, ý 3: mỗi ô tô màu phải có ảnh qua trục cũng tô màu; trục có thể là đường chéo.", "Going further 8.1, idea 3: every shaded square needs its mirror image shaded; the line can be a diagonal.") },
        { id: "b", marks: 1, ask: T("Bắt đầu lại từ hình ban đầu. Tô thêm HAI ô để hình có đối xứng quay bậc 2. Hai ô nào?", "Start again from the original shape. Shade TWO more squares so it has rotational symmetry of order 2. Which two?"),
          think: [T("Bậc 2: quay nửa vòng (180°) quanh tâm lưới, hình vẫn như cũ.", "Order 2: after a half turn (180°) about the centre of the grid it looks the same."),
            T("Quay nửa vòng, ô A1 đến chỗ D4. Với mỗi ô đen, tìm ô đối diện qua tâm – ô nào còn trắng?", "A half turn takes A1 to D4. For every black square find the one opposite through the centre – which are still white?")],
          links: [X(8, 1), L(14, 5, 3)], fields: [txt("Hai ô / Two squares", "C1, C3", ["C3, C1", "C1C3", "C3C1"])],
          answer: A("C1, C3 : quay 180° đưa B4 → C1 và B2 → C3 ; A1 ↔ D4 và A4 ↔ D1 đã có sẵn.", "C1, C3 : a half turn takes B4 → C1 and B2 → C3 ; A1 ↔ D4 and A4 ↔ D1 are already there.",
            "Mở rộng 8.1, ý 4: bậc 2 cần mỗi ô tô màu có ô đối diện qua tâm cũng tô màu.", "Going further 8.1, idea 4: order 2 needs every shaded square's opposite through the centre shaded too.") },
      ] },
    { id: "Q19", topic: T("Biểu đồ thân và lá", "Stem-and-leaf diagram"),
      stim: [TXT("Biểu đồ cho điểm bài kiểm tra Toán của một nhóm học sinh. Khóa: 1 | 3 nghĩa là 13 điểm.", "The diagram shows some students' maths test marks. Key: 1 | 3 means 13 marks."),
        { type: "table", caption: T("Biểu đồ thân và lá", "Stem-and-leaf diagram"), head: [T("Thân", "Stem"), T("Lá", "Leaf")],
          rows: [["0", "2  5"], ["1", "3  6  7  8"], ["2", "0  2  3  5  5  6  7  9"], ["3", "0"]], rowHead: true }],
      items: [
        { id: "a", marks: 1, ask: T("Khoảng biến thiên (range) của điểm số là bao nhiêu?", "What is the range of the marks?"),
          think: [T("Đọc giá trị nhỏ nhất (hàng đầu) và lớn nhất (hàng cuối) bằng khóa.", "Read the smallest (first row) and largest (last row) values using the key."),
            T("Range là MỘT số: lớn nhất trừ nhỏ nhất, không phải viết 'từ … đến …'.", "The range is ONE number: largest minus smallest, not 'from … to …'.")],
          links: [L(16, 3, 2), L(16, 6, 0)], fields: [num("Range", 28)],
          answer: A("Nhỏ nhất 2, lớn nhất 30 ; range = 30 − 2 = 28", "Smallest 2, largest 30 ; range = 30 − 2 = 28",
            "Bài 16.6, ý 1: khoảng biến thiên = lớn nhất − nhỏ nhất. Mark scheme không chấp nhận ghi '2 – 30'.", "Lesson 16.6, idea 1: range = largest − smallest. The mark scheme does not accept '2 – 30'.") },
        { id: "b", marks: 1, ask: T("Trung vị (median) của điểm số là bao nhiêu?", "What is the median of the marks?"),
          think: [T("Đếm có tất cả bao nhiêu giá trị (đếm số lá).", "Count how many values there are (count the leaves)."),
            T("Số giá trị lẻ thì trung vị là giá trị chính giữa; đếm từ đầu đến vị trí đó, nhớ đọc bằng khóa.", "With an odd count the median is the middle value; count along to it and read it with the key.")],
          links: [L(16, 3, 3), L(16, 3, 1)], fields: [num("Median", 22)],
          answer: A("Có 15 giá trị; trung vị là giá trị thứ 8 : 2, 5, 13, 16, 17, 18, 20, 22 → trung vị = 22", "15 values; the median is the 8th : 2, 5, 13, 16, 17, 18, 20, 22 → median = 22",
            "Bài 16.3, ý 4: đếm tới giá trị ở giữa; lá đã xếp tăng dần nên đếm trực tiếp được.", "Lesson 16.3, idea 4: count to the middle value; the leaves are in order so you can count straight along.") },
      ] },
    { id: "Q20", topic: T("Cộng hỗn số", "Adding mixed numbers"), items: [
      { id: "a", marks: 2, ask: T("Tính 3 2/3 + 1 3/5 (đáp án viết dạng hỗn số).", "Work out 3 2/3 + 1 3/5 (give a mixed number)."),
        think: [T("Cộng phần nguyên riêng, phần phân số riêng.", "Add the whole numbers and the fractions separately."),
          T("2/3 + 3/5: cần mẫu số chung – bội chung nhỏ nhất của 3 và 5.", "2/3 + 3/5: you need a common denominator – the LCM of 3 and 5."),
          T("Nếu tổng phân số lớn hơn 1, đổi phần thừa thành 1 đơn vị và cộng vào phần nguyên.", "If the fractions add to more than 1, turn the extra whole into 1 and add it to the whole numbers.")],
        links: [L(7, 6, 0), L(7, 3, 2)], fields: [num("=", 5.2667, 0.0001)],
        answer: A("3 + 1 = 4 ; 2/3 + 3/5 = 10/15 + 9/15 = 19/15 = 1 4/15 ; tổng = 5 4/15 (≈ 5.2667 ).", "3 + 1 = 4 ; 2/3 + 3/5 = 10/15 + 9/15 = 19/15 = 1 4/15 ; total = 5 4/15 (≈ 5.2667 ).",
          "Bài 7.6, ý 1 và Bài 7.3, ý 3: quy đồng mẫu rồi cộng phần nguyên và phần phân số riêng; mark scheme cho 1 điểm khi có mẫu chung 15.",
          "Lesson 7.6, idea 1 and Lesson 7.3, idea 3: common denominator, then add the whole and fraction parts separately; the mark scheme gives 1 mark for the common denominator 15.") },
    ] },
    { id: "Q21", topic: T("Dựng đường phân giác của góc", "Constructing an angle bisector"),
      stim: [SVG(Q21_ANGLE, "Một góc nhọn được đánh dấu", "An acute angle, marked"),
        TXT("Đề yêu cầu chia đôi góc bằng thước kẻ và compa, giữ lại các nét dựng. Hãy vẽ một góc tương tự lên giấy rồi làm.", "Bisect the angle using only a ruler and compasses and leave your construction lines. Draw a similar angle on paper and do it.")],
      items: [
        { id: "a", marks: 2, ask: T("Dựng đường phân giác của góc. Mô tả các bước em đã làm.", "Construct the bisector of the angle. Describe your steps."),
          think: [T("Bước 1 dùng đỉnh góc làm tâm: vẽ một cung cắt cả hai cạnh.", "Step 1 uses the vertex as the centre: draw one arc that crosses both arms."),
            T("Từ hai giao điểm đó, vẽ hai cung có CÙNG bán kính cắt nhau bên trong góc.", "From those two crossing points draw two arcs with the SAME radius that meet inside the angle."),
            T("Nối đỉnh góc với giao điểm của hai cung. Kiểm tra bằng thước đo góc: hai nửa có bằng nhau không?", "Join the vertex to where the arcs meet. Check with a protractor: are the two halves equal?")],
          links: [L(5, 3, 4)],
          scheme: [P("Cung từ đỉnh cắt hai cạnh, rồi hai cung bằng nhau từ hai giao điểm cắt nhau trong góc (giữ nét dựng)", "An arc from the vertex cutting both arms, then two equal arcs from those points crossing inside the angle (arcs left showing)", ["cung", "arc", "compa", "compass", "giao", "cross", "radius", "bán kính"]),
            P("Đường thẳng nối đỉnh với giao điểm hai cung, chia góc thành hai góc bằng nhau (sai lệch tối đa 2°)", "A line from the vertex through the crossing point, splitting the angle into two equal angles (within 2°)", ["nối", "join", "đỉnh", "vertex", "bằng nhau", "equal", "line", "đường"])],
          answer: A("1) Tâm ở đỉnh, vẽ cung cắt hai cạnh tại P và Q. 2) Giữ nguyên độ mở compa, vẽ cung tâm P và cung tâm Q, cắt nhau tại R trong góc. 3) Kẻ đường từ đỉnh qua R – đó là đường phân giác.",
            "1) With the compass point on the vertex, draw an arc cutting the arms at P and Q. 2) Keep the same radius, draw arcs from P and from Q meeting at R inside the angle. 3) Rule a line from the vertex through R – that is the bisector.",
            "Bài 5.3, ý 5: đường phân giác chia góc thành hai góc bằng nhau. Mark scheme: 1 điểm cho cung đúng vị trí, 2 điểm khi dựng chính xác (±2°) và còn thấy nét cung.",
            "Lesson 5.3, idea 5: the angle bisector splits the angle into two equal angles. Mark scheme: 1 mark for arcs in the right places, 2 for an accurate construction (±2°) with arcs visible.") },
      ] },
    { id: "Q22", topic: T("So sánh phân số phần tô màu", "Comparing the fraction shaded"),
      stim: [SVG(Q22_SHAPES, "Hình A: lưới 3 × 3 ô, tô một hình thoi nằm trong khối 2 × 2 góc trên trái và nửa ô góc dưới phải. Hình B: lưới 3 × 2 ô, tô cột giữa.",
        "Shape A: a 3 × 3 grid with a diamond inside the top-left 2 × 2 block and half of the bottom-right square shaded. Shape B: a 3 × 2 grid with the middle column shaded.")],
      items: [
        { id: "a", marks: 2, ask: T("Hình nào có phân số phần tô màu lớn hơn? Giải thích.", "Which shape has the larger fraction of itself shaded? Explain."),
          think: [T("Hình A: hình thoi chiếm bao nhiêu ô vuông trong khối 2 × 2? (Mỗi ô bị cắt đôi theo đường chéo.)", "Shape A: how many squares does the diamond cover in its 2 × 2 block? (Each square is cut in half by a diagonal.)"),
            T("Viết hai phân số: (số ô tô) / (tổng số ô) cho A và B.", "Write both fractions: (squares shaded) / (total squares) for A and B."),
            T("So sánh hai phân số bằng cách quy đồng mẫu số.", "Compare them using a common denominator.")],
          links: [X(7, 2), L(7, 2, 0)],
          scheme: [P("Tính đúng hai phân số: A là 2,5/9 = 5/18, B là 2/6 = 1/3", "Both fractions correct: A is 2.5/9 = 5/18, B is 2/6 = 1/3", ["5/18", "18", "1/3", "2/6", "2.5", "2,5"]),
            P("Kết luận hình B, có lý do (ví dụ 1/3 = 6/18 > 5/18)", "Conclude shape B with a reason (e.g. 1/3 = 6/18 > 5/18)", ["hình b", "shape b", "6/18", "lớn hơn", "larger", "more"])],
          answer: A("Hình B. A: hình thoi = 4 nửa ô = 2 ô, cộng nửa ô → 2,5/9 = 5/18. B: 2/6 = 1/3 = 6/18. Vì 6/18 > 5/18 nên B có phần tô lớn hơn.",
            "Shape B. A: the diamond = 4 half-squares = 2 squares, plus half a square → 2.5/9 = 5/18. B: 2/6 = 1/3 = 6/18. Since 6/18 > 5/18, B has the larger fraction shaded.",
            "Mở rộng 7.2, ý 2: phần tô = diện tích tô ÷ cả hình, nửa ô tính 1/2; Bài 7.2, ý 1: quy đồng để so sánh. Mark scheme: không cho điểm nếu chỉ ghi B mà không có lý do.",
            "Going further 7.2, idea 2: fraction shaded = shaded area ÷ whole, a half square counts 1/2; Lesson 7.2, idea 1: common denominators to compare. Mark scheme: no marks for B without a reason.") },
      ] },
    { id: "Q23", topic: T("Đường chéo của tứ giác", "Diagonals of quadrilaterals"),
      stim: [{ type: "table", caption: T("Đánh ✓ nếu tính chất LUÔN đúng, ✗ nếu không phải lúc nào cũng đúng (hàng Hình vuông đề đã điền mẫu)", "Tick ✓ if the property is ALWAYS true, cross ✗ if it is not always true (the Square row is done as an example)"),
        head: ["", T("Hai đường chéo vuông góc", "Diagonals are perpendicular"), T("Hai đường chéo bằng nhau", "Diagonals have equal length")],
        rows: [[T("Hình vuông", "Square"), "✓", "✓"], [T("Hình thoi", "Rhombus"), "…", "…"], [T("Hình chữ nhật", "Rectangle"), "…", "…"], [T("Hình thang", "Trapezium"), "…", "…"]], rowHead: true }],
      items: [
        { id: "a", marks: 2, ask: T("Hoàn thành bảng cho hình thoi, hình chữ nhật và hình thang.", "Complete the table for the rhombus, the rectangle and the trapezium."),
          think: [T("'Luôn đúng' nghĩa là đúng với MỌI hình loại đó, không chỉ hình vuông (hình vuông cũng là hình thoi và hình chữ nhật đặc biệt).", "'Always true' means true for EVERY shape of that kind, not just the square (a square is a special rhombus and a special rectangle)."),
            T("Vẽ một hình thoi dẹt và một hình chữ nhật dài rồi vẽ hai đường chéo: đo và quan sát.", "Draw a flat rhombus and a long rectangle, then their diagonals: measure and look."),
            T("Với hình thang, thử một hình thang lệch hẳn sang một bên.", "For the trapezium, try one that leans well over to one side.")],
          links: [X(8, 1), L(8, 1, 4)],
          fields: [mc("Hình thoi – vuông góc / Rhombus – perpendicular", TICK, 0), mc("Hình thoi – bằng nhau / Rhombus – equal", TICK, 1),
            mc("Hình chữ nhật – vuông góc / Rectangle – perpendicular", TICK, 1), mc("Hình chữ nhật – bằng nhau / Rectangle – equal", TICK, 0),
            mc("Hình thang – vuông góc / Trapezium – perpendicular", TICK, 1), mc("Hình thang – bằng nhau / Trapezium – equal", TICK, 1)],
          answer: A("Hình thoi: ✓ vuông góc, ✗ bằng nhau. Hình chữ nhật: ✗ vuông góc, ✓ bằng nhau. Hình thang: ✗, ✗.",
            "Rhombus: ✓ perpendicular, ✗ equal. Rectangle: ✗ perpendicular, ✓ equal. Trapezium: ✗, ✗.",
            "Mở rộng 8.1, ý 2: tính chất đường chéo của từng tứ giác. Mark scheme: 2 điểm khi đúng hết; 1 điểm khi đúng 2 hàng hoặc 1 cột; ô để trống không được tính.",
            "Going further 8.1, idea 2: diagonal properties of each quadrilateral. Mark scheme: 2 marks all correct; 1 mark for 2 correct rows or 1 correct column; blank cells score nothing.") },
      ] },
    { id: "Q24", topic: T("Mốt, trung vị, khoảng biến thiên và trung bình", "Mode, median, range and mean"),
      stim: [TXT("Hari có bốn thẻ số: 4, 7 và hai thẻ bị úp (chưa biết số).", "Hari has four number cards: 4, 7 and two face-down cards (unknown numbers).")],
      items: [
        { id: "a", marks: 1, ask: T("Nếu mode (giá trị mốt) của bốn số là 4 và trung vị (median) là 5, hai số còn thiếu là gì?", "If the mode of the four numbers is 4 and the median is 5, what are the two missing numbers?"),
          think: [T("Mode là 4 → số 4 phải xuất hiện nhiều nhất. Vậy một thẻ úp là số mấy?", "Mode 4 → 4 must appear most often. So what is one hidden card?"),
            T("Bốn số xếp tăng dần: trung vị là trung bình của số thứ 2 và thứ 3. Số nào cùng với 4 cho trung bình 5?", "Four numbers in order: the median is the mean of the 2nd and 3rd. Which number with 4 averages 5?")],
          links: [L(16, 6, 0), L(16, 3, 3)], fields: [num("Số nhỏ hơn / Smaller", 4), num("Số lớn hơn / Larger", 6)],
          answer: A("Một thẻ là 4 (để mode = 4). Xếp: 4, 4, ?, 7 hoặc 4, 4, 7, ?; trung vị = (4 + ?) ÷ 2 = 5 nên ? = 6 . Hai số: 4 và 6 (dãy 4, 4, 6, 7).",
            "One card is 4 (so the mode is 4). In order 4, 4, ?, 7: median = (4 + ?) ÷ 2 = 5 , so ? = 6 . The numbers are 4 and 6 (4, 4, 6, 7).",
            "Bài 16.6, ý 1: mốt là giá trị xuất hiện nhiều nhất; Bài 16.3, ý 4: số giá trị chẵn thì trung vị là trung bình hai giá trị giữa.", "Lesson 16.6, idea 1: the mode is the most common value; Lesson 16.3, idea 4: with an even count the median is the mean of the middle two.") },
        { id: "b", marks: 1, ask: T("Nếu khoảng biến thiên (range) của bốn số là 3 và trung bình cộng là 6, hai số còn thiếu là gì?", "If the range of the four numbers is 3 and their mean is 6, what are the two missing numbers?"),
          think: [T("Trung bình 6 với 4 số → tổng bốn số là bao nhiêu? Hai thẻ úp có tổng bao nhiêu?", "Mean 6 with 4 numbers → what is the total? What do the two hidden cards add up to?"),
            T("Range 3 mà đã có 4 và 7 (cách nhau đúng 3) → mọi số phải nằm trong khoảng nào?", "Range 3, and 4 and 7 are already 3 apart → every number must lie between which values?")],
          links: [L(16, 6, 3), L(16, 6, 0)], fields: [num("Số nhỏ hơn / Smaller", 6), num("Số lớn hơn / Larger", 7)],
          answer: A("Tổng = 6 × 4 = 24 ; hai thẻ úp có tổng 24 − 4 − 7 = 13 . Range 3 nên các số nằm từ 4 đến 7: 6 + 7 = 13 . Hai số: 6 và 7 .",
            "Total = 6 × 4 = 24 ; the hidden cards add to 24 − 4 − 7 = 13 . Range 3 keeps every number from 4 to 7: 6 + 7 = 13 . The numbers are 6 and 7 .",
            "Bài 16.6, ý 4: tổng = trung bình × số giá trị, dùng để tìm giá trị thiếu; ý 1: range = lớn nhất − nhỏ nhất.", "Lesson 16.6, idea 4: total = mean × number of values, to find missing values; idea 1: range = largest − smallest.") },
      ] },
  ] });
})();

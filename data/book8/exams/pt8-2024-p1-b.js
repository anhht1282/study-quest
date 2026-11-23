// 📝 Progression Test Mathematics Stage 8, Paper 1 (UCLES 2024) – questions 14–26 (part "b").
// Questions 1–13 and the paper header live in pt8-2024-p1-a.js. Format: EXAM_GUIDE.md.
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
  const TF = [T("Chắc chắn đúng", "Must be true"), T("Có thể đúng", "Could be true"), T("Chắc chắn sai", "Must be false")];

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "pt8-2024-p1"; });
  if (!ex) { ex = { id: "pt8-2024-p1", book: "8", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Progression Test Toán Stage 8 – Paper 1 (đề thật 2024)", "Progression Test Maths Stage 8 – Paper 1 (real paper, 2024)");
  ex.note = T("Đề thật của Cambridge: 26 câu, 50 điểm, 1 giờ, không dùng máy tính. Cần thước kẻ, thước đo góc, compa (giấy can nếu muốn).",
    "A real Cambridge paper: 26 questions, 50 marks, 1 hour, no calculator. You need geometrical instruments (tracing paper optional).");

  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size, italic) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + (italic ? " font-style='italic'" : "") + ">" + s + "</text>";
  };

  const Q14_NORTH = SVG0(260, 190) + "<path d='M130 150 V40'/><polygon points='130,30 124,44 136,44' fill='currentColor'/><circle cx='130' cy='150' r='2.5' fill='currentColor'/>" +
    tx(130, 22, "North", "middle") + tx(130, 170, "X", "middle", 14, true) + "</svg>";

  // Q20: grid for y = 2x − 1, x from −2 to 2 (50 px per unit), y from −6 to 6 (18 px per unit); origin (130, 125)
  const Q20_GRID = (function () {
    let s = SVG0(270, 250) + "<g stroke-dasharray='3 3' stroke-width='0.8'>";
    for (let i = 0; i <= 8; i++) s += "<path d='M" + (30 + i * 25) + " 17 V233'/>";
    for (let j = 0; j <= 12; j++) s += "<path d='M30 " + (17 + j * 18) + " H230'/>";
    s += "</g><path d='M20 125 H245 M130 241 V8' stroke-width='2'/><polygon points='252,125 242,120 242,130' fill='currentColor'/><polygon points='130,2 125,12 135,12' fill='currentColor'/>";
    [-2, -1, 1, 2].forEach(function (x) { s += tx(130 + x * 50, 140, x < 0 ? "−" + (-x) : String(x), "middle", 11); });
    for (let y = -6; y <= 6; y++) if (y) s += tx(125, 129 - y * 18, y < 0 ? "−" + (-y) : String(y), "end", 10);
    return s + tx(122, 140, "0", "end", 11) + tx(262, 129, "x", "middle", 13, true) + tx(118, 10, "y", "middle", 13, true) + "</svg>";
  })();

  const Q22_TESS = SVG0(360, 160) + "<polygon points='120,20 340,20 260,140 40,140'/><path d='M80 80 L300 80 M230 20 L150 140'/>" +
    "<path d='M142 20 A22 22 0 0 1 107.8 38.3'/><path d='M177.8 98.3 A22 22 0 0 1 168 80'/>" +
    tx(138, 52, "x°", "middle", 12, true) + tx(156, 104, "y°", "middle", 12, true) + "</svg>";

  const Q26_SQ = SVG0(200, 110) + "<rect x='70' y='20' width='60' height='60'/>" +
    tx(60, 22, "B", "end", 14, true) + tx(140, 22, "C", "start", 14, true) + tx(60, 90, "A", "end", 14, true) + tx(140, 90, "D", "start", 14, true) + "</svg>";

  ex.parts.push({ id: "b", order: 2, title: T("Câu 14–26", "Questions 14–26"), questions: [
    { id: "Q14", topic: T("Vẽ góc phương vị", "Drawing a bearing"),
      stim: [SVG(Q14_NORTH, "Điểm X và mũi tên chỉ hướng Bắc", "Point X with a North arrow"),
        TXT("Vẽ hình tương tự lên giấy: một điểm X và một đường thẳng đứng chỉ hướng Bắc.", "Copy this onto paper: a point X and a vertical line pointing North.")],
      items: [
        { id: "a", marks: 1, ask: T("Từ điểm X, vẽ đường theo góc phương vị 285°.", "Draw a bearing of 285° from point X."),
          think: [T("Góc phương vị đo từ hướng Bắc, quay theo chiều nào?", "A bearing is measured from North, turning which way?"),
            T("285° lớn hơn 270° (hướng Tây) một ít. Vậy đường kẻ nằm giữa hướng Tây và hướng Bắc, gần hướng nào hơn?", "285° is a little more than 270° (West). So the line lies between West and North – closer to which one?"),
            T("Thước đo góc chỉ đo tới 180°: đo phần còn thiếu từ hướng Bắc quay ngược lại (360° − 285°), hoặc đo từ hướng Tây lên.", "A protractor only goes to 180°: measure the gap back from North (360° − 285°), or measure up from West.")],
          links: [L(14, 1, 0), L(14, 1, 2)],
          scheme: [P("Đường thẳng từ X lệch khỏi hướng Bắc 285° theo chiều kim đồng hồ: tức 75° ngược chiều kim đồng hồ từ Bắc, hay 15° phía trên hướng Tây (sai số ±2°)",
            "A line from X at 285° clockwise from North: that is 75° anticlockwise from North, or 15° above due West (within ±2°)", ["285", "75", "15", "tây", "west", "clockwise", "chiều kim", "anticlockwise", "ngược"])],
          answer: A("Đặt thước đo góc tại X. Tây là 270°, nên 285° = 270° + 15°: kẻ đường từ X sang trái, chếch lên 15° so với hướng Tây (tức 75° ngược chiều kim đồng hồ tính từ Bắc).",
            "Put the protractor on X. West is 270°, so 285° = 270° + 15°: rule a line from X to the left, 15° above due West (that is 75° anticlockwise from North).",
            "Bài 14.1, ý 1: đo từ Bắc theo chiều kim đồng hồ; ý 3: Tây = 270°. Mark scheme: 1 điểm cho đường đúng 285° (±2°), không cần ghi số đo.",
            "Lesson 14.1, idea 1: measure clockwise from North; idea 3: West = 270°. Mark scheme: 1 mark for a line at 285° (±2°); the angle need not be labelled.") },
      ] },
    { id: "Q15", topic: T("Trừ hỗn số", "Subtracting mixed numbers"), items: [
      { id: "a", marks: 3, ask: T("Tính 5 7/12 − 3 3/4. Viết kết quả là hỗn số tối giản.", "Work out 5 7/12 − 3 3/4. Give your answer as a mixed number in its simplest form."),
        think: [T("Hai phân số cần cùng mẫu. Mẫu 4 đổi thành mẫu 12 thế nào?", "The fractions need the same denominator. How do quarters become twelfths?"),
          T("Nếu phần phân số của số bị trừ nhỏ hơn, hãy 'mượn' 1 từ phần nguyên (1 = 12/12), hoặc đổi cả hai thành phân số lớn hơn 1.", "If the first fraction part is smaller, 'borrow' 1 from the whole number (1 = 12/12), or change both into improper fractions."),
          T("Cuối cùng rút gọn phân số và kiểm tra bằng ước lượng: kết quả phải gần 6 − 4.", "Finally simplify the fraction and check with an estimate: the answer should be near 6 − 4.")],
        links: [L(7, 3, 0), L(7, 3, 2), L(7, 3, 1)], fields: [txt(T("Hỗn số", "Mixed number"), "1 5/6")],
        answer: A("3/4 = 9/12. 5 7/12 = 4 19/12 ; 4 19/12 − 3 9/12 = 1 10/12 = 1 5/6 (hoặc 67/12 − 45/12 = 22/12 = 11/6 = 1 5/6 ).",
          "3/4 = 9/12. 5 7/12 = 4 19/12 ; 4 19/12 − 3 9/12 = 1 10/12 = 1 5/6 (or 67/12 − 45/12 = 22/12 = 11/6 = 1 5/6 ).",
          "Bài 7.3, ý 1: quy đồng mẫu trước khi trừ; ý 3: trừ phần nguyên và phần phân số, thiếu thì mượn 1; ý 2: đổi ra phân số. Mark scheme: chỉ chấp nhận 1 5/6 cho đủ 3 điểm; 11/6, 22/12 hay 1 10/12 được 2 điểm; quy đồng đúng được 1 điểm.",
          "Lesson 7.3, idea 1: common denominator before subtracting; idea 3: subtract wholes and fractions, borrowing 1 if needed; idea 2: or use improper fractions. Mark scheme: only 1 5/6 gets all 3 marks; 11/6, 22/12 or 1 10/12 get 2; a correct common denominator gets 1.") },
    ] },
    { id: "Q16", topic: T("Trung điểm của đoạn thẳng", "Midpoint of a line segment"),
      stim: [TXT("M = (1, 3) là trung điểm của đoạn AB. Đề cho sẵn: A = (−2, …) và B = (…, 7).", "M = (1, 3) is the midpoint of AB. The paper gives A = (−2, …) and B = (…, 7).")],
      items: [
        { id: "a", marks: 2, ask: T("Điền tọa độ còn thiếu của A và của B.", "Fill in the missing coordinates of A and of B."),
          think: [T("Trung điểm nằm chính giữa: từ A đến M bao xa thì từ M đến B cũng xa như vậy, với từng tọa độ.", "The midpoint is exactly halfway: A to M is the same step as M to B, for each coordinate."),
            T("Hoành độ: từ −2 đến 1 là tăng mấy? Đi thêm một bước như thế nữa.", "x: from −2 to 1 goes up by how much? Take the same step again."),
            T("Tung độ: B có y = 7, M có y = 3. Từ B đến M giảm mấy? Giảm thêm chừng ấy nữa để tới A.", "y: B has y = 7, M has y = 3. How much does it drop from B to M? Drop the same again to reach A.")],
          links: [L(14, 2, 2), L(14, 2, 1)], fields: [txt(T("Tung độ của A", "A: y-coordinate"), "-1", ["y=-1"]), num(T("Hoành độ của B", "B: x-coordinate"), 4)],
          answer: A("Tung độ: 7 → 3 giảm 4, nên A có 3 − 4, tức y = −1 . Hoành độ: −2 → 1 tăng 3, nên B có x = 1 + 3 = 4 . A = (−2, −1), B = (4, 7).",
            "y: 7 → 3 drops 4, so A has 3 − 4, that is y = −1 . x: −2 → 1 rises 3, so B has x = 1 + 3 = 4 . A = (−2, −1), B = (4, 7).",
            "Bài 14.2, ý 3: biết trung điểm M và một đầu mút thì đầu kia = 2M − đầu đã biết: 2 × 3 − 7 = −1 và 2 × 1 − (−2) = 4. Mark scheme: 1 điểm mỗi số.",
            "Lesson 14.2, idea 3: knowing the midpoint M and one end, the other end = 2M − known end: 2 × 3 − 7 = −1 and 2 × 1 − (−2) = 4. Mark scheme: 1 mark each.") },
      ] },
    { id: "Q17", topic: T("Đổi km sang dặm (miles)", "Kilometres to miles"),
      stim: [TXT("Một phép tính: 56 km + 4.3 miles = x miles.", "A statement: 56 kilometres + 4.3 miles = x miles.")],
      items: [
        { id: "a", marks: 2, ask: T("Tìm giá trị của x.", "Work out the value of x."),
          think: [T("Không cộng được km với dặm: đổi 56 km sang dặm trước.", "You cannot add km to miles: change 56 km into miles first."),
            T("Nhớ cặp quy đổi của sách: 8 km ≈ bao nhiêu dặm? 56 km gấp mấy lần 8 km?", "Recall the book's pair: 8 km ≈ how many miles? How many lots of 8 km are in 56 km?"),
            T("Sau đó cộng thêm 4.3 dặm.", "Then add the 4.3 miles.")],
          links: [L(15, 1, 1), L(15, 1, 0)], fields: [num("x", 39.3, 0, "miles")],
          answer: A("56 ÷ 8 = 7 ; 7 × 5 = 35 dặm. x = 35 + 4,3 = 39.3", "56 ÷ 8 = 7 ; 7 × 5 = 35 miles. x = 35 + 4.3 = 39.3",
            "Bài 15.1, ý 2: km sang dặm nhân 5/8 (chia 8 rồi nhân 5); ý 1: 5 dặm ≈ 8 km. Mark scheme: 1 điểm khi dùng 1 km = 5/8 dặm hoặc 1 dặm = 1,6 km (thấy 35 là được).",
            "Lesson 15.1, idea 2: km to miles – multiply by 5/8 (÷ 8 then × 5); idea 1: 5 miles ≈ 8 km. Mark scheme: 1 mark for using 1 km = 5/8 mile or 1 mile = 1.6 km (35 seen implies it).") },
      ] },
    { id: "Q18", topic: T("Thay số vào biểu thức", "Substitute into expressions"),
      stim: [TXT("Cho x = −2 và y = 5.", "Take x = −2 and y = 5.")],
      items: [
        { id: "a", marks: 2, ask: T("Tính giá trị của hai biểu thức: 4(y − x) và 10y − 3x².", "Find the value of each expression: 4(y − x) and 10y − 3x²."),
          think: [T("Thay số vào và giữ dấu ngoặc quanh số âm: y − x = 5 − (−2). Trừ một số âm là cộng.", "Substitute and keep brackets round the negative: y − x = 5 − (−2). Subtracting a negative means adding."),
            T("3x² nghĩa là 3 × (x²): bình phương x trước (số âm bình phương ra số dương), rồi mới nhân 3.", "3x² means 3 × (x²): square x first (a negative squared is positive), then multiply by 3.")],
          links: [L(2, 2, 0), L(2, 2, 1)], fields: [num("4(y − x)", 28), num("10y − 3x²", 38)],
          answer: A("4(y − x) = 4 × (5 + 2) = 4 × 7 = 28 ; 10y − 3x² = 50 − 3 × 4 = 50 − 12 = 38", "4(y − x) = 4 × (5 + 2) = 4 × 7 = 28 ; 10y − 3x² = 50 − 3 × 4 = 50 − 12 = 38",
            "Bài 2.2, ý 1: thay số theo đúng thứ tự phép tính; ý 2: (−2)² = 4, và 3x² là 3 × x², không phải (3x)². Mark scheme: 1 điểm mỗi giá trị.",
            "Lesson 2.2, idea 1: substitute and keep the order of operations; idea 2: (−2)² = 4, and 3x² is 3 × x², not (3x)². Mark scheme: 1 mark each.") },
      ] },
    { id: "Q19", topic: T("Dấu hiệu chia hết", "Divisibility tests"),
      stim: [TXT("Jamila có một số có 6 chữ số; hai chữ số bị che: 4 ■ ■ 3 5 6.", "Jamila has a 6-digit number with two digits hidden: 4 ■ ■ 3 5 6.")],
      items: [
        { id: "a", marks: 2, ask: T("Với mỗi câu \"Số của tôi chia hết cho 4 / 5 / 8 / 9\", chọn: chắc chắn đúng, có thể đúng, hay chắc chắn sai.",
          "For each statement \"My number is divisible by 4 / 5 / 8 / 9\", choose: must be true, could be true, or must be false."),
          think: [T("Với mỗi số chia, dấu hiệu nhìn vào những chữ số nào? Các chữ số đó có bị che không?", "For each divisor, which digits does the test look at? Are any of them hidden?"),
            T("Chia hết cho 4 và cho 8 chỉ phụ thuộc vào vài chữ số CUỐI – ở đây đều nhìn thấy. Thử chia chúng.", "Divisibility by 4 and by 8 depends only on the LAST few digits – here they are all visible. Try dividing them."),
            T("Chia hết cho 9 dùng tổng TẤT CẢ các chữ số, kể cả hai chữ số bị che. Thử vài cách điền.", "Divisibility by 9 uses the sum of ALL the digits, including the hidden ones. Try a few fillings.")],
          links: [X(1, 1)],
          fields: [mc(T("Chia hết cho 4", "Divisible by 4"), TF, 0), mc(T("Chia hết cho 5", "Divisible by 5"), TF, 2),
            mc(T("Chia hết cho 8", "Divisible by 8"), TF, 2), mc(T("Chia hết cho 9", "Divisible by 9"), TF, 1)],
          answer: A("Cho 4: hai chữ số cuối 56 = 4 × 14 → chắc chắn đúng. Cho 5: chữ số cuối là 6 → chắc chắn sai. Cho 8: ba chữ số cuối 356 = 8 × 44 + 4 → chắc chắn sai. Cho 9: tổng chữ số = 18 + (hai chữ số che); ví dụ 400 356 chia hết, 410 356 thì không → có thể đúng.",
            "By 4: last two digits 56 = 4 × 14 → must be true. By 5: last digit 6 → must be false. By 8: last three digits 356 = 8 × 44 + 4 → must be false. By 9: digit sum = 18 + (the hidden two); 400356 works, 410356 does not → could be true.",
            "Mở rộng 1.1, ý 2–4: dấu hiệu chia hết cho 4 (hai chữ số cuối), 8 (ba chữ số cuối), 5 (chữ số cuối), 9 (tổng chữ số); có chữ số bị che thì chỉ 'có thể'. Mark scheme: 2 điểm đúng cả bốn, 1 điểm đúng 2 hoặc 3.",
            "Going further 1.1, ideas 2–4: tests for 4 (last two digits), 8 (last three), 5 (last digit), 9 (digit sum); a test that needs a hidden digit gives only 'could be'. Mark scheme: 2 marks for all four, 1 mark for 2 or 3.") },
      ] },
    { id: "Q20", topic: T("Bảng giá trị và đồ thị của y = 2x − 1", "Table of values and graph of y = 2x − 1"),
      stim: [{ type: "table", caption: T("Bảng giá trị của y = 2x − 1 (… là ô trống)", "Table of values for y = 2x − 1 (… is a gap)"),
        head: ["x", "−2", "…", "2"], rows: [["y", "…", "−3", "…"]], rowHead: true },
        SVG(Q20_GRID, "Lưới tọa độ: x từ −2 đến 2, y từ −6 đến 6", "Coordinate grid: x from −2 to 2, y from −6 to 6")],
      items: [
        { id: "a", marks: 2, ask: T("Điền ba ô trống của bảng giá trị.", "Fill the three gaps in the table of values."),
          think: [T("Khi biết x: thay x vào 2x − 1 (nhân trước, trừ sau).", "When x is given: substitute it into 2x − 1 (multiply first, then subtract)."),
            T("Khi biết y = −3: giải 2x − 1 = −3 bằng phép tính ngược.", "When y = −3 is given: solve 2x − 1 = −3 with inverse operations.")],
          links: [L(11, 2, 0), L(11, 1, 2)],
          fields: [txt(T("y khi x = −2", "y when x = −2"), "-5", ["y=-5"]), txt(T("x khi y = −3", "x when y = −3"), "-1", ["x=-1"]), num(T("y khi x = 2", "y when x = 2"), 3)],
          answer: A("x = −2: 2 × (−2) − 1 = −5, nên y = −5 ; y = −3: 2x = −2 nên x = −1 ; x = 2: y = 4 − 1 = 3 .",
            "x = −2: 2 × (−2) − 1 = −5, so y = −5 ; y = −3: 2x = −2 , so x = −1 ; x = 2: y = 4 − 1 = 3 .",
            "Bài 11.2, ý 1: thay từng x vào hàm để có y; Bài 11.1, ý 3: biết đầu ra thì giải phương trình. Mark scheme: bảng đúng hết được 2 điểm; đúng 2 ô được 1 điểm.",
            "Lesson 11.2, idea 1: substitute each x to get y; Lesson 11.1, idea 3: knowing the output, solve an equation. Mark scheme: the whole table correct gets 2 marks; two correct values get 1.") },
        { id: "b", marks: 1, ask: T("Vẽ đồ thị y = 2x − 1 trên lưới (vẽ lại lưới lên giấy).", "Draw the graph of y = 2x − 1 on the grid (copy the grid onto paper)."),
          think: [T("Mỗi cột của bảng là một điểm (x, y). Chấm ba điểm lên lưới.", "Each column of the table is a point (x, y). Plot the three points."),
            T("Ba điểm phải thẳng hàng. Nối bằng thước một đường thẳng kéo dài hết từ x = −2 đến x = 2.", "The three points must be in a line. Rule one straight line right across from x = −2 to x = 2.")],
          links: [L(11, 2, 1), L(11, 2, 3)],
          scheme: [P("Chấm đúng ba điểm (−2, −5), (−1, −3), (2, 3) và kẻ bằng thước một đường thẳng đi qua chúng, kéo dài ít nhất từ (−2, −5) đến (2, 3)",
            "Plot (−2, −5), (−1, −3), (2, 3) and rule one straight line through them, reaching at least from (−2, −5) to (2, 3)", ["(-2, -5)", "(2, 3)", "thẳng", "straight", "thước", "ruler", "ruled", "đường"])],
          answer: A("Chấm (−2, −5), (−1, −3), (0, −1), (2, 3) rồi kẻ một đường thẳng bằng thước qua tất cả, từ x = −2 đến x = 2. Đường cắt trục y tại −1.",
            "Plot (−2, −5), (−1, −3), (0, −1), (2, 3) and rule one straight line through them from x = −2 to x = 2. It crosses the y-axis at −1.",
            "Bài 11.2, ý 2: mỗi cặp (x, y) là một điểm, nối bằng đường thẳng; ý 4: điểm nằm trên đồ thị khi thỏa hàm. Mark scheme: 3 điểm cho bảng đúng VÀ đường thẳng đúng; nếu bảng sai, vẫn được 1 điểm khi vẽ đúng ba điểm của mình.",
            "Lesson 11.2, idea 2: each (x, y) pair is a point, joined with a straight line; idea 4: a point is on the graph when it fits the function. Mark scheme: 3 marks for the correct table AND line; with a wrong table, 1 mark for plotting your own three points correctly.") },
      ] },
    { id: "Q21", topic: T("Ước chung lớn nhất (HCF)", "Highest common factor"),
      stim: [TXT("Eva nói: \"Ước chung lớn nhất (ƯCLN) của 36 và 60 là 6.\"", "Eva says: \"The highest common factor of 36 and 60 is 6.\"")],
      items: [
        { id: "a", marks: 1, ask: T("Chứng tỏ Eva sai: ƯCLN thật của 36 và 60 là bao nhiêu? (Có thể liệt kê ước hoặc dùng thừa số nguyên tố.)", "Show that Eva is wrong: what is the real HCF of 36 and 60? (You may list factors or use prime factors.)"),
          think: [T("Liệt kê các ước của 36 và các ước của 60, rồi tìm số lớn nhất có mặt trong cả hai danh sách.", "List the factors of 36 and of 60, then find the biggest number in both lists."),
            T("Hoặc dùng thừa số nguyên tố: 36 = 2² × 3², 60 = 2² × 3 × 5. Lấy thừa số chung với số mũ nhỏ nhất.", "Or use prime factors: 36 = 2² × 3², 60 = 2² × 3 × 5. Take the shared factors with the smaller powers."),
            T("Kiểm tra ý của Eva: 36 ÷ 6 và 60 ÷ 6 còn có ước chung nào lớn hơn 1 không?", "Test Eva's idea: do 36 ÷ 6 and 60 ÷ 6 still share a factor bigger than 1?")],
          links: [L(1, 1, 3), L(1, 1, 1)], fields: [num("HCF", 12)],
          answer: A("36 = 2² × 3², 60 = 2² × 3 × 5 → ƯCLN = 2² × 3 = 12 . 12 là ước chung và lớn hơn 6, nên Eva sai (36 ÷ 6 = 6 và 60 ÷ 6 = 10 vẫn còn ước chung 2).",
            "36 = 2² × 3², 60 = 2² × 3 × 5 → HCF = 2² × 3 = 12 . 12 is a common factor bigger than 6, so Eva is wrong (36 ÷ 6 = 6 and 60 ÷ 6 = 10 still share the factor 2).",
            "Bài 1.1, ý 4: ƯCLN lấy các thừa số nguyên tố chung với số mũ nhỏ nhất. Mark scheme: chấp nhận liệt kê ước, so sánh thừa số nguyên tố, hoặc chỉ ra 'ƯCLN đúng là 12'.",
            "Lesson 1.1, idea 4: the HCF takes the shared prime factors with the smallest powers. Mark scheme: listing factors, comparing prime factors, or saying 'the correct HCF is 12' all count.") },
      ] },
    { id: "Q22", topic: T("Góc trong mẫu lát kín bằng hình bình hành", "Angles in a tessellation of parallelograms"),
      stim: [SVG(Q22_TESS, "Bốn hình bình hành giống nhau lát kín (không có trục đối xứng); góc x° ở góc trên bên trái, góc y° ở điểm giữa",
        "Four identical parallelograms in a tessellation (no lines of symmetry); angle x° at the top-left corner, angle y° at the centre")],
      items: [
        { id: "a", marks: 1, ask: T("Viết một cặp giá trị có thể có của x và y.", "Write down a possible pair of values for x and y."),
          think: [T("Góc x và góc y nằm ở hai góc KỀ nhau của cùng một loại hình bình hành. Hai góc kề nhau của hình bình hành có liên hệ gì?", "x and y sit at two NEIGHBOURING corners of the same parallelogram shape. How are neighbouring angles of a parallelogram related?"),
            T("Nhìn hình: góc nào tù, góc nào nhọn?", "Look at the drawing: which angle is obtuse and which is acute?"),
            T("'Không có trục đối xứng' loại bỏ hình chữ nhật: góc nào KHÔNG được dùng?", "'No lines of symmetry' rules out rectangles: which angle size is NOT allowed?")],
          links: [L(8, 1, 2), L(5, 1, 3)],
          scheme: [P("Hai góc có tổng 180°, x tù và y nhọn (ví dụ x = 120, y = 60); không dùng 90°",
            "Two angles adding to 180°, x obtuse and y acute (e.g. x = 120, y = 60); 90° is not allowed", ["180", "120", "60", "tù", "obtuse", "nhọn", "acute", "bù", "supplementary"])],
          answer: A("Ví dụ x = 120, y = 60 (bất kỳ cặp nào có x + y = 180, x tù, y nhọn, không dùng 90).",
            "For example x = 120, y = 60 (any pair with x + y = 180, x obtuse and y acute, not 90).",
            "Bài 8.1, ý 3: hình bình hành có cạnh đối song song; Bài 5.1, ý 4: hai góc trong cùng phía bù nhau (tổng 180°). Mark scheme: hai góc có tổng 180°; chấp nhận cả x nhọn, y tù; không chấp nhận 90°.",
            "Lesson 8.1, idea 3: a parallelogram has parallel opposite sides; Lesson 5.1, idea 4: co-interior angles add to 180°. Mark scheme: two angles that add to 180°; x acute with y obtuse is also accepted; 90° is not.") },
      ] },
    { id: "Q23", topic: T("Phân tích thành nhân tử", "Factorise an expression"),
      stim: [TXT("Biểu thức: 12x² + 18x − 30xy", "The expression: 12x² + 18x − 30xy")],
      items: [
        { id: "a", marks: 2, ask: T("Phân tích hoàn toàn biểu thức trên thành nhân tử (factorise).", "Factorise the expression completely."),
          think: [T("Tìm ƯCLN của ba hệ số 12, 18, 30.", "Find the HCF of the numbers 12, 18 and 30."),
            T("Chữ nào có mặt trong CẢ BA số hạng? Đặt cả số và chữ chung ra ngoài ngoặc.", "Which letter is in ALL THREE terms? Put both the number and the letter outside the bracket."),
            T("Chia từng số hạng cho phần chung, rồi mở ngoặc lại để kiểm tra.", "Divide each term by the common part, then expand to check.")],
          links: [L(2, 4, 1), L(2, 4, 3), L(2, 4, 4)],
          fields: [txt(T("Kết quả", "Answer"), "6x(2x+3-5y)", ["6x(2x + 3 - 5y)", "6x(2x-5y+3)", "6x(3+2x-5y)", "6x(3-5y+2x)", "6x(-5y+2x+3)", "6x(-5y+3+2x)", "(2x+3-5y)6x"])],
          answer: A("ƯCLN của 12, 18, 30 là 6; x có trong cả ba số hạng → đặt 6x ra ngoài. Kiểm tra: 6x × 2x = 12x², 6x × 3 = 18x, 6x × 5y = 30xy. Kết quả: 6x(2x + 3 − 5y)",
            "The HCF of 12, 18, 30 is 6; x is in all three terms → take out 6x. Check: 6x × 2x = 12x², 6x × 3 = 18x, 6x × 5y = 30xy. Answer: 6x(2x + 3 − 5y)",
            "Bài 2.4, ý 2: tìm ƯCLN của các số hạng (cả số và chữ); ý 4: phải đặt ƯCLN lớn nhất; ý 5: mở ngoặc để kiểm tra. Mark scheme: 1 điểm cho phân tích chưa hết, như 2x(6x + 9 − 15y) hay 6(2x² + 3x − 5xy).",
            "Lesson 2.4, idea 2: find the HCF of the terms (numbers and letters); idea 4: take out the highest common factor; idea 5: expand to check. Mark scheme: 1 mark for a partial factorisation such as 2x(6x + 9 − 15y) or 6(2x² + 3x − 5xy).") },
      ] },
    { id: "Q24", topic: T("Viết tích thành lũy thừa của thừa số nguyên tố", "Writing a product as powers of prime factors"),
      stim: [TXT("Điền số mũ: 48 × 150 = 2^□ × 3^□ × 5^□", "Fill in the powers: 48 × 150 = 2^□ × 3^□ × 5^□")],
      items: [
        { id: "a", marks: 2, ask: T("Tìm số mũ (power) của 2, của 3 và của 5.", "Find the power of 2, of 3 and of 5."),
          think: [T("Không cần tính 48 × 150: phân tích từng số thành thừa số nguyên tố (cây thừa số).", "No need to work out 48 × 150: write each number as a product of prime factors (factor trees)."),
            T("Gộp lại: nhân cùng cơ số thì cộng số mũ.", "Combine them: multiplying the same base adds the powers.")],
          links: [L(1, 1, 1), L(1, 1, 2), L(1, 4, 2)], fields: [num(T("Số mũ của 2", "Power of 2"), 5), num(T("Số mũ của 3", "Power of 3"), 2), num(T("Số mũ của 5", "Power of 5"), 2)],
          answer: A("48 = 2⁴ × 3 ; 150 = 2 × 3 × 5² ; tích = 2⁴⁺¹ × 3¹⁺¹ × 5² = 2^ 5 × 3^ 2 × 5^ 2 (kiểm tra 32 × 9 × 25 = 7200 = 48 × 150).",
            "48 = 2⁴ × 3 ; 150 = 2 × 3 × 5² ; product = 2⁴⁺¹ × 3¹⁺¹ × 5² = 2^ 5 × 3^ 2 × 5^ 2 (check 32 × 9 × 25 = 7200 = 48 × 150).",
            "Bài 1.1, ý 2–3: cây thừa số và viết gọn bằng số mũ; Bài 1.4, ý 3: nhân cùng cơ số thì cộng số mũ. Mark scheme: 1 điểm cho hai số mũ đúng hoặc phân tích đúng 48, 150 hay 7200.",
            "Lesson 1.1, ideas 2–3: factor trees and index form; Lesson 1.4, idea 3: multiplying the same base adds the powers. Mark scheme: 1 mark for two correct powers, or a correct breakdown of 48, 150 or 7200.") },
      ] },
    { id: "Q25", topic: T("Biểu đồ thân và lá; so sánh hai phân bố", "Stem-and-leaf diagram; comparing two distributions"),
      stim: [TXT("Chiều dài (cm) của 10 con cá nước ngọt: 6.9  7.6  7.8  6  5.7  6.5  5.1  7.2  7.1  7.8", "Lengths (cm) of a sample of 10 freshwater fish: 6.9  7.6  7.8  6  5.7  6.5  5.1  7.2  7.1  7.8")],
      items: [
        { id: "a", marks: 3, ask: T("Vẽ biểu đồ thân và lá (stem-and-leaf) có thứ tự cho các chiều dài này, kèm khóa (key).", "Draw an ordered stem-and-leaf diagram for these lengths, with a key."),
          think: [T("Với số thập phân, thân là phần nguyên (cm), lá là chữ số phần mười. 6 cm viết là 6.0.", "With decimals the stem is the whole number of cm and the leaf is the tenths digit. 6 cm is 6.0."),
            T("Xếp lá trên mỗi hàng theo thứ tự tăng dần; đếm lại có đủ 10 lá.", "Put the leaves in each row in order; count that there are 10 leaves."),
            T("Khóa giải thích một ô, ví dụ thân 6 lá 5 nghĩa là bao nhiêu cm?", "The key explains one entry: what does stem 6, leaf 5 mean in cm?")],
          links: [L(16, 3, 0), L(16, 3, 4), L(16, 3, 1)],
          scheme: [P("Hàng 5 | 1 7 và hàng 6 | 0 5 9 đúng", "Rows 5 | 1 7 and 6 | 0 5 9 correct", ["5 | 1 7", "6 | 0 5 9", "1 7", "0 5 9", "thân", "stem"]),
            P("Hàng 7 | 1 2 6 8 8 đúng, lá xếp tăng dần (đủ 10 lá)", "Row 7 | 1 2 6 8 8 correct, leaves in order (10 leaves)", ["1 2 6 8 8", "7 |", "thứ tự", "order", "tăng"]),
            P("Có khóa đúng, ví dụ 5 | 1 nghĩa là 5.1 cm", "A correct key, e.g. 5 | 1 means 5.1 cm", ["key", "khóa", "khoá", "5.1", "5,1"])],
          answer: A("5 | 1 7\n6 | 0 5 9\n7 | 1 2 6 8 8\nKhóa: 5 | 1 nghĩa là 5,1 cm.", "5 | 1 7\n6 | 0 5 9\n7 | 1 2 6 8 8\nKey: 5 | 1 means 5.1 cm.",
            "Bài 16.3, ý 1: thân, lá và luôn có khóa; ý 5: khóa có thể là số thập phân (4 | 7 = 4,7); ý 2: lá xếp tăng dần. Mark scheme: 3 điểm khi đủ, có thứ tự và có khóa; 2 điểm nếu thiếu một trong các yêu cầu.",
            "Lesson 16.3, idea 1: stems, leaves and always a key; idea 5: the key can be a decimal (4 | 7 = 4.7); idea 2: leaves in order. Mark scheme: 3 marks for complete, ordered and keyed; 2 marks if one of these is missing.") },
        { id: "b", marks: 4, ask: T("10 con cá nước mặn (mẫu khác) có trung vị (median) 8.4 cm và khoảng biến thiên (range) 5.8 cm. Viết HAI so sánh giữa chiều dài cá nước ngọt và cá nước mặn, nêu số liệu và ý nghĩa thực tế.",
          "10 saltwater fish (a different sample) have median 8.4 cm and range 5.8 cm. Write TWO comparisons between the lengths of the freshwater and the saltwater fish, in context, including the statistics you use."),
          stim: [{ type: "table", caption: T("Cá nước mặn", "Saltwater fish"), head: ["", T("Nước mặn", "Saltwater")],
            rows: [[T("Trung vị", "Median"), "8.4 cm"], [T("Khoảng biến thiên", "Range"), "5.8 cm"]], rowHead: true }],
          think: [T("Tìm trung vị và khoảng biến thiên của cá nước ngọt trước. Có 10 giá trị: trung vị nằm giữa giá trị thứ mấy và thứ mấy?", "First find the freshwater median and range. With 10 values, the median is halfway between which two?"),
            T("So sánh 1 dùng trung vị: nói loài nào 'trung bình dài hơn'.", "Comparison 1 uses the medians: say which fish are 'longer on average'."),
            T("So sánh 2 dùng khoảng biến thiên: nói loài nào có chiều dài 'đều hơn' hay 'khác nhau nhiều hơn'. Nhớ ghi các con số.", "Comparison 2 uses the ranges: say which fish vary more (or are more consistent) in length. Include the numbers.")],
          links: [L(16, 6, 2), L(16, 3, 3), L(16, 6, 0)],
          scheme: [P("Trung vị cá nước ngọt = 7 cm", "Freshwater median = 7 cm", ["7 cm", "7cm", "median 7", "trung vị 7", "7.0", "7,0"]),
            P("Trung bình, cá nước ngọt ngắn hơn cá nước mặn (7 cm so với 8.4 cm)", "On average the freshwater fish are shorter (7 cm against 8.4 cm)", ["shorter", "ngắn hơn", "longer", "dài hơn", "8.4", "8,4", "1.4", "1,4"]),
            P("Khoảng biến thiên cá nước ngọt = 2.7 cm", "Freshwater range = 2.7 cm", ["2.7", "2,7"]),
            P("Chiều dài cá nước mặn khác nhau nhiều hơn / cá nước ngọt đều hơn (5.8 cm so với 2.7 cm)", "The saltwater lengths vary more / the freshwater lengths are more consistent (5.8 cm against 2.7 cm)", ["vary", "consistent", "đều hơn", "khác nhau", "spread", "5.8", "5,8"])],
          answer: A("Cá nước ngọt (đã xếp): 5,1 5,7 6 6,5 6,9 7,1 7,2 7,6 7,8 7,8 → trung vị = (6,9 + 7,1) ÷ 2 = 7 cm; khoảng biến thiên = 7,8 − 5,1 = 2,7 cm.\n1) Trung vị 7 cm < 8,4 cm: trung bình cá nước ngọt ngắn hơn cá nước mặn.\n2) Khoảng biến thiên 2,7 cm < 5,8 cm: chiều dài cá nước mặn khác nhau nhiều hơn (cá nước ngọt đều hơn).",
            "Freshwater (in order): 5.1 5.7 6 6.5 6.9 7.1 7.2 7.6 7.8 7.8 → median = (6.9 + 7.1) ÷ 2 = 7 cm; range = 7.8 − 5.1 = 2.7 cm.\n1) Median 7 cm < 8.4 cm: on average the freshwater fish are shorter than the saltwater fish.\n2) Range 2.7 cm < 5.8 cm: the saltwater fish vary more in length (the freshwater fish are more consistent).",
            "Bài 16.6, ý 3: so sánh hai tập dữ liệu bằng một số trung bình (bên nào dài hơn) và khoảng biến thiên (bên nào đều hơn); Bài 16.3, ý 4: 10 giá trị thì trung vị là trung bình hai giá trị giữa. Mark scheme: mỗi so sánh 2 điểm (số liệu đúng + câu so sánh có ngữ cảnh); câu 'cá nước mặn có khoảng biến thiên lớn hơn' không có ngữ cảnh thì không được điểm.",
            "Lesson 16.6, idea 3: compare two data sets with an average (which is longer) and the range (which is more consistent); Lesson 16.3, idea 4: with 10 values the median is the mean of the middle two. Mark scheme: 2 marks per comparison (correct statistic + comparison in context); 'saltwater has a bigger range' with no context scores nothing.") },
      ] },
    { id: "Q26", topic: T("Phép tịnh tiến hình vuông", "Translation of a square"),
      stim: [SVG(Q26_SQ, "Hình vuông ABCD: B trên trái, C trên phải, A dưới trái, D dưới phải", "Square ABCD: B top left, C top right, A bottom left, D bottom right"),
        TXT("Cạnh hình vuông dài 5 đơn vị. Trên lưới tọa độ, C ở (16, 11). Sau đó hình vuông được tịnh tiến 4 đơn vị sang trái và 2 đơn vị xuống dưới.",
          "The square has side 5 units. On a grid, C is at (16, 11). ABCD is then moved by a translation 4 left and 2 down.")],
      items: [
        { id: "a", marks: 2, ask: T("Tìm tọa độ của A và B sau phép tịnh tiến.", "Find the coordinates of A and B after the translation."),
          think: [T("Trước hết tìm B và A trước khi dịch: B ở bên trái C bao nhiêu đơn vị? A ở dưới B bao nhiêu?", "First find B and A before the move: how far left of C is B? How far below B is A?"),
            T("Sang trái thì x giảm, xuống dưới thì y giảm – mỗi đỉnh dịch như nhau.", "Moving left makes x smaller, moving down makes y smaller – every corner moves the same.")],
          links: [L(14, 3, 1), L(14, 3, 3)],
          fields: [num(T("A: hoành độ x", "A: x"), 7), num(T("A: tung độ y", "A: y"), 4), num(T("B: hoành độ x", "B: x"), 7), num(T("B: tung độ y", "B: y"), 9)],
          answer: A("Trước khi dịch: B = (11, 11), A = (11, 6). Dịch 4 trái, 2 xuống: A = ( 7 , 4 ), B = ( 7 , 9 ).",
            "Before the move: B = (11, 11), A = (11, 6). Move 4 left, 2 down: A = ( 7 , 4 ), B = ( 7 , 9 ).",
            "Bài 14.3, ý 2: sang trái x giảm, xuống dưới y giảm; ý 4: cộng (−4, −2) vào từng tọa độ. Mark scheme: 1 điểm cho mỗi cặp tọa độ đúng.",
            "Lesson 14.3, idea 2: left lowers x, down lowers y; idea 4: add (−4, −2) to each point. Mark scheme: 1 mark for each correct pair.") },
      ] },
  ] });
})();

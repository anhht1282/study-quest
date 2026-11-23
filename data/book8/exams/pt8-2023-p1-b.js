// 📝 Cambridge Lower Secondary Progression Test, Mathematics Stage 8, Paper 1 (UCLES 2023, 3142_01, 50 marks, 1 hour,
// no calculator). Real past paper: docs/exams/math8/stage8_2023_p1_qp.pdf + stage8_2023_p1_ms.pdf. Format: EXAM_GUIDE.md.
// This file: questions 15–27 (part "b"). Questions 1–14 live in pt8-2023-p1-a.js. Key terms: glossary-pt8-2023-p1.js.
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, n, idea) { return { unit: unit, sec: unit + "." + n, idea: idea }; };
  const Q = function (unit, n, idea) { return { unit: unit, sec: unit + "." + n, idea: idea, quiet: true }; };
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

  // Q16(a): parallelogram, top 15 cm, perpendicular height 6 cm (dotted), sloping side 7.5 cm
  const Q16_PARA = SVG0(330, 120) + "<polygon points='50,25 195,25 176,106 29,106'/><path d='M72 25 V106' stroke-dasharray='3 3'/><path d='M72 98 h8 v8'/>" +
    tx(122, 18, "15 cm", "middle", 12) + tx(77, 66, "6 cm", "start", 12) + tx(191, 72, "7.5 cm", "start", 12) + NTS(320, 40) + "</svg>";
  // Q16(b): trapezium, parallel sides 4 mm and 10 mm, perpendicular height 5 mm (dotted)
  const Q16_TRAP = SVG0(330, 155) + "<polygon points='72,20 160,20 241,130 20,130'/><path d='M98 20 V130' stroke-dasharray='3 3'/><path d='M98 122 h8 v8'/>" +
    tx(116, 14, "4 mm", "middle", 12) + tx(103, 80, "5 mm", "start", 12) + tx(130, 148, "10 mm", "middle", 12) + NTS(320, 40) + "</svg>";

  // Q17: grid x −8…5, y −8…8; triangle V (−8, 4), (−2, 7), (4, 1); shaded triangle T (0, −1), (−2, −2), (2, −3)
  const Q17_GRID = (function () {
    const X = function (x) { return 190 + 20 * x; };
    const Y = function (y) { return 180 - 20 * y; };
    let s = SVG0(320, 365) + "<g stroke-width='0.6' stroke-dasharray='2 2'>";
    for (let x = -8; x <= 5; x++) s += "<path d='M" + X(x) + " " + Y(8) + " V" + Y(-8) + "'/>";
    for (let y = -8; y <= 8; y++) s += "<path d='M" + X(-8) + " " + Y(y) + " H" + X(5) + "'/>";
    s += "</g><path d='M" + X(-8) + " 180 H" + (X(5) + 14) + " M190 " + (Y(-8) + 4) + " V" + (Y(8) - 14) + "'/>" +
      "<path d='M" + (X(5) + 8) + " 176 L" + (X(5) + 14) + " 180 L" + (X(5) + 8) + " 184 M186 " + (Y(8) - 8) + " L190 " + (Y(8) - 14) + " L194 " + (Y(8) - 8) + "'/>";
    for (let x = -8; x <= 5; x++) if (x !== 0) s += tx(X(x), 194, x < 0 ? "−" + (-x) : String(x), "middle", 9);
    for (let y = -8; y <= 8; y++) if (y !== 0) s += tx(185, Y(y) + 3, y < 0 ? "−" + (-y) : String(y), "end", 9);
    s += tx(184, 194, "0", "end", 9) + tx(X(5) + 16, 194, "x", "start", 12, true) + tx(196, Y(8) - 12, "y", "start", 12, true);
    s += "<polygon points='" + [[-8, 4], [-2, 7], [4, 1]].map(function (p) { return X(p[0]) + "," + Y(p[1]); }).join(" ") + "' stroke-width='1.8'/>";
    s += "<polygon points='" + [[0, -1], [-2, -2], [2, -3]].map(function (p) { return X(p[0]) + "," + Y(p[1]); }).join(" ") + "' stroke-width='1.8' fill='currentColor' fill-opacity='0.25'/>";
    return s + tx(X(-2), Y(4) + 5, "V", "middle", 13) + tx(X(0.7), Y(-2) + 5, "T", "middle", 12) + "</svg>";
  })();

  // Q26: sketch of square ABCD (A bottom left, B bottom right, C top right, D top left)
  const Q26_SQ = SVG0(200, 90) + "<rect x='75' y='20' width='50' height='50'/>" + tx(68, 78, "A", "end", 13, true) + tx(132, 78, "B", "start", 13, true) +
    tx(132, 22, "C", "start", 13, true) + tx(68, 22, "D", "end", 13, true) + "</svg>";

  const PLACE = [T("Bên trong hình vuông", "Inside the square"), T("Bên ngoài hình vuông", "Outside the square"), T("Là một đỉnh", "A vertex"), T("Trên cạnh, không phải đỉnh", "On an edge, not a vertex")];
  const BLANK = "…";

  ex.parts.push({ id: "b", order: 2, title: T("Câu 15–27", "Questions 15–27"), questions: [
    { id: "Q15", topic: T("Mở ngoặc", "Expanding brackets"), items: [
      { id: "a", marks: 1, ask: T("Mở ngoặc (expand): 5t(t² + 2t − 3)", "Expand the brackets: 5t(t² + 2t − 3)"),
        think: [T("Nhân 5t với TỪNG số hạng trong ngoặc – có ba số hạng, kể cả số hạng mang dấu trừ.", "Multiply 5t by EACH term in the bracket – there are three, including the one with a minus sign."),
          T("t × t² viết gọn thế nào? Nhân hệ số với hệ số, cộng số mũ của t.", "How do you write t × t² in short? Multiply the numbers and add the powers of t.")],
        links: [L(2, 3, 0), L(2, 3, 1), L(2, 3, 2)],
        fields: [txt("5t(t² + 2t − 3) =", "5t³+10t²-15t", ["5t^3+10t^2-15t", "10t²+5t³-15t", "-15t+10t²+5t³"])],
        answer: A("5t × t² = 5t³ ; 5t × 2t = 10t² ; 5t × (−3) = −15t ; vậy 5t(t² + 2t − 3) = 5t³ + 10t² − 15t",
          "5t × t² = 5t³ ; 5t × 2t = 10t² ; 5t × (−3) = −15t ; so 5t(t² + 2t − 3) = 5t³ + 10t² − 15t",
          "Bài 2.3, ý 1: nhân số hạng ngoài ngoặc với MỌI số hạng trong ngoặc; ý 2: chữ nhân với chính nó thì tăng số mũ (t × t² = t³); ý 3: dấu trừ đi theo số hạng.",
          "Lesson 2.3, idea 1: multiply the outside term by EVERY term inside; idea 2: a letter times itself raises the power (t × t² = t³); idea 3: the minus sign stays with its term.") },
    ] },
    { id: "Q16", topic: T("Diện tích hình bình hành và hình thang", "Area of a parallelogram and a trapezium"), items: [
      { id: "a", marks: 1, ask: T("Tính diện tích hình bình hành (cm²).", "Work out the area of the parallelogram (cm²)."),
        stim: [SVG(Q16_PARA, "Hình bình hành: cạnh đáy 15 cm, chiều cao vuông góc 6 cm (nét chấm), cạnh bên nghiêng 7.5 cm (không đúng tỉ lệ)",
          "A parallelogram: base 15 cm, perpendicular height 6 cm (dotted), sloping side 7.5 cm (not to scale)")],
        think: [T("Diện tích hình bình hành cần hai số đo nào? Số nào trong ba số đo là thừa?", "Which two lengths does a parallelogram's area need? Which of the three lengths is not needed?"),
          T("Chiều cao phải VUÔNG GÓC với đáy (đường chấm có ký hiệu góc vuông).", "The height must be PERPENDICULAR to the base (the dotted line with the right-angle mark).")],
        links: [L(15, 2, 0), L(15, 2, 1)], fields: [num("A", 90, 0, "cm²")],
        answer: A("A = đáy × chiều cao = 15 × 6 = 90 cm² (cạnh nghiêng 7,5 cm không dùng).", "A = base × height = 15 × 6 = 90 cm² (the 7.5 cm sloping side is not used).",
          "Bài 15.2, ý 1: diện tích hình bình hành = đáy × chiều cao vuông góc, không dùng cạnh bên nghiêng.", "Lesson 15.2, idea 1: parallelogram area = base × perpendicular height, not the sloping side.") },
      { id: "b", marks: 2, ask: T("Tính diện tích hình thang (mm²).", "Work out the area of the trapezium (mm²)."),
        stim: [SVG(Q16_TRAP, "Hình thang: hai cạnh song song 4 mm và 10 mm, chiều cao vuông góc 5 mm (nét chấm) (không đúng tỉ lệ)",
          "A trapezium: parallel sides 4 mm and 10 mm, perpendicular height 5 mm (dotted) (not to scale)")],
        think: [T("Công thức diện tích hình thang dùng hai cạnh song song và chiều cao. Đừng quên nhân với ½.", "The trapezium formula uses the two parallel sides and the height. Do not forget the ½."),
          T("Cộng hai cạnh song song trước, rồi nhân với chiều cao, rồi chia đôi.", "Add the two parallel sides first, then multiply by the height, then halve.")],
        links: [L(15, 2, 2), L(15, 2, 3)], fields: [num("A", 35, 0, "mm²")],
        answer: A("A = ½ × (a + b) × h = ½ × (4 + 10) × 5 = ½ × 14 × 5 = 7 × 5 = 35 mm²", "A = ½ × (a + b) × h = ½ × (4 + 10) × 5 = ½ × 14 × 5 = 7 × 5 = 35 mm²",
          "Bài 15.2, ý 3: diện tích hình thang = ½ × (a + b) × h; ý 4: hai bản sao ghép thành hình bình hành nên chia đôi. Mark scheme: 1 điểm cho cách làm đúng như ½ × 5 × (4 + 10); cắt thành hình chữ nhật và tam giác cũng được.",
          "Lesson 15.2, idea 3: trapezium area = ½ × (a + b) × h; idea 4: two copies make a parallelogram, so halve it. Mark scheme: 1 mark for a correct method such as ½ × 5 × (4 + 10); splitting into a rectangle and triangles is fine too.") },
    ] },
    { id: "Q17", topic: T("Biến hình trên lưới tọa độ", "Transformations on a coordinate grid"),
      stim: [SVG(Q17_GRID, "Lưới tọa độ (x từ −8 đến 5, y từ −8 đến 8). Tam giác V có đỉnh (−8, 4), (−2, 7), (4, 1). Tam giác T (tô đậm) có đỉnh (0, −1), (−2, −2), (2, −3)",
        "A coordinate grid (x from −8 to 5, y from −8 to 8). Triangle V has vertices (−8, 4), (−2, 7), (4, 1). Triangle T (shaded) has vertices (0, −1), (−2, −2), (2, −3)")],
      items: [
        { id: "a", marks: 2, ask: T("Một phép biến hình biến tam giác T thành tam giác V. Đó là loại phép biến hình nào, và hệ số tỉ lệ (scale factor) là bao nhiêu?",
          "A transformation maps triangle T onto triangle V. What type of transformation is it, and what is the scale factor?"),
          think: [T("So kích thước hai tam giác: V có cùng cỡ với T không? Nếu cỡ thay đổi thì chỉ có một loại phép biến hình làm được.", "Compare the sizes: is V the same size as T? If the size changes, only one type of transformation can do it."),
            T("Chọn một cạnh của T và cạnh tương ứng của V, ví dụ cạnh nối (−2, −2) với (2, −3) và cạnh nối (−8, 4) với (4, 1). Độ dịch ngang của cạnh lớn gấp mấy lần cạnh nhỏ?", "Take a side of T and the matching side of V, e.g. the side from (−2, −2) to (2, −3) and the side from (−8, 4) to (4, 1). How many times bigger is the across-distance of the big side?")],
          links: [Q(14, 6, 0), Q(14, 6, 4)],
          fields: [mc(T("Loại phép biến hình", "Type of transformation"), [T("phép tịnh tiến", "translation"), T("phép phản xạ", "reflection"), T("phép quay", "rotation"), T("phép phóng to", "enlargement")], 3),
            num(T("Hệ số tỉ lệ", "Scale factor"), 3)],
          answer: A("Phép phóng to (enlargement): hình giữ nguyên dạng nhưng lớn hơn. Cạnh từ (−2, −2) đến (2, −3) dịch ngang 4 ô; cạnh tương ứng của V từ (−8, 4) đến (4, 1) dịch ngang 12 ô → hệ số tỉ lệ 12 ÷ 4 = 3 (tâm phóng to là (1, −5)).",
            "An enlargement: the shape keeps its form but gets bigger. The side from (−2, −2) to (2, −3) goes 4 squares across; the matching side of V from (−8, 4) to (4, 1) goes 12 across → scale factor 12 ÷ 4 = 3 (centre of enlargement (1, −5)).",
            "Bài 14.6, ý 1: phép phóng to nhân mọi độ dài với k, hình ảnh đồng dạng với vật; ý 5: k = độ dài ảnh ÷ độ dài vật. Tịnh tiến, phản xạ, quay đều giữ nguyên kích thước nên không thể là chúng. Mark scheme: 1 điểm mỗi câu.",
            "Lesson 14.6, idea 1: an enlargement multiplies every length by k, the image is similar to the object; idea 5: k = image length ÷ object length. Translations, reflections and rotations keep the size, so it cannot be one of them. Mark scheme: 1 mark for each sentence.") },
        { id: "b", marks: 2, ask: T("Vẽ ảnh của tam giác T khi quay 270° ngược chiều kim đồng hồ quanh điểm (−2, −3). Ghi tọa độ ba đỉnh của ảnh.",
          "Draw the image of triangle T after a rotation of 270° anticlockwise about the point (−2, −3). Write the coordinates of its three vertices."),
          think: [T("Quay 270° ngược chiều kim đồng hồ giống quay bao nhiêu độ theo chiều kim đồng hồ? (Dùng giấy can nếu có.)", "A 270° anticlockwise turn is the same as how many degrees clockwise? (Use tracing paper if you have it.)"),
            T("Với mỗi đỉnh: đếm từ tâm (−2, −3) đi ngang bao nhiêu, đi dọc bao nhiêu; quay «mũi tên» đó một phần tư vòng rồi đếm lại từ tâm.", "For each vertex: count how far across and how far up it is from the centre (−2, −3); turn that «arrow» a quarter turn, then count again from the centre."),
            T("Đỉnh (−2, −2) ở ngay trên tâm 1 ô: sau khi quay nó sẽ nằm ở phía nào của tâm?", "The vertex (−2, −2) is 1 square straight above the centre: on which side of the centre will it be after the turn?")],
          links: [L(14, 5, 2), L(14, 5, 4), L(14, 5, 0)],
          scheme: [P("Tam giác ảnh có đúng kích thước và hướng (một cạnh thẳng đứng dài 2 ô, đỉnh thứ ba lệch 1 ô)", "The image has the right size and orientation (one side vertical, 2 squares long; the third vertex 1 square to the side)",
            ["(-1, -3)", "(−1, −3)", "(0, -5)", "(0, −5)", "(-2, -7)", "(−2, −7)", "90", "clockwise", "cùng chiều"]),
            P("Đúng vị trí: các đỉnh tại (−1, −3), (0, −5) và (−2, −7)", "The right position: vertices at (−1, −3), (0, −5) and (−2, −7)",
            ["(-1, -3)", "(−1, −3)", "(0, -5)", "(0, −5)", "(-2, -7)", "(−2, −7)"])],
          answer: A("270° ngược chiều = 90° cùng chiều kim đồng hồ. Từ tâm (−2, −3): đỉnh (−2, −2) là «lên 1» → «phải 1» → (−1, −3); đỉnh (0, −1) là «phải 2, lên 2» → «phải 2, xuống 2» → (0, −5); đỉnh (2, −3) là «phải 4» → «xuống 4» → (−2, −7). Ảnh: (−1, −3), (0, −5), (−2, −7).",
            "270° anticlockwise = 90° clockwise. From the centre (−2, −3): vertex (−2, −2) is «up 1» → «right 1» → (−1, −3); vertex (0, −1) is «right 2, up 2» → «right 2, down 2» → (0, −5); vertex (2, −3) is «right 4» → «down 4» → (−2, −7). Image: (−1, −3), (0, −5), (−2, −7).",
            "Bài 14.5, ý 3: quay 270° ngược chiều = quay 90° cùng chiều; ý 5: với tâm bất kỳ, lấy vectơ từ tâm tới điểm, quay vectơ rồi cộng lại vào tâm. Mark scheme: 1 điểm nếu đúng cỡ và hướng nhưng sai vị trí, hoặc nếu quay nhầm 270° cùng chiều (ra (−3, −3), (−2, 1), (−4, −1)).",
            "Lesson 14.5, idea 3: 270° anticlockwise = 90° clockwise; idea 5: for any centre, take the vector from the centre to the point, turn it, add it back to the centre. Mark scheme: 1 mark for the right size and orientation in the wrong place, or for turning 270° clockwise by mistake (giving (−3, −3), (−2, 1), (−4, −1)).") },
      ] },
    { id: "Q18", topic: T("Đếm số có bốn chữ số", "Counting four-digit numbers"),
      stim: [TXT("Mike có bốn tấm thẻ số: 2, 2, 2, 5. Bạn dùng mỗi thẻ đúng một lần để xếp thành một số có bốn chữ số.", "Mike has four number cards: 2, 2, 2, 5. He uses each card once to make a four-digit number.")],
      items: [
        { id: "a", marks: 1, ask: T("Mỗi cách kết hợp (combination) các thẻ cho một số. Mike có thể xếp được bao nhiêu số có bốn chữ số khác nhau?", "Each combination of the cards gives a number. How many different four-digit numbers could he make?"),
          think: [T("Ba thẻ số 2 giống hệt nhau: đổi chỗ hai thẻ 2 có tạo ra số mới không?", "The three 2 cards are identical: does swapping two of them make a new number?"),
            T("Vậy chỉ cần quyết định thẻ 5 nằm ở đâu. Liệt kê có hệ thống mọi cách kết hợp.", "So you only need to decide where the 5 goes. List every combination systematically.")],
          links: [L(13, 1, 3)], fields: [num(T("Số lượng", "How many"), 4)],
          answer: A("Thẻ 5 có thể ở hàng nghìn, trăm, chục hoặc đơn vị: 5222, 2522, 2252, 2225 → 4 số.", "The 5 can be in the thousands, hundreds, tens or ones place: 5222, 2522, 2252, 2225 → 4 numbers.",
            "Bài 13.1, ý 4: liệt kê có hệ thống để không sót, không trùng. Ba thẻ 2 giống nhau nên chỉ vị trí của thẻ 5 tạo ra số khác nhau.",
            "Lesson 13.1, idea 4: list systematically so nothing is missed or repeated. The three 2s are identical, so only the position of the 5 makes the numbers different.") },
      ] },
    { id: "Q19", topic: T("Lập biểu thức từ lời văn", "Writing an expression from words"),
      stim: [TXT("Jamila có p cây bút chì. Hassan có ít hơn Jamila 3 cây. Naomi có số bút gấp 4 lần Hassan.", "Jamila has p pencils. Hassan has 3 fewer pencils than Jamila. Naomi has 4 times as many pencils as Hassan.")],
      items: [
        { id: "a", marks: 3, ask: T("Viết biểu thức theo p cho TỔNG số bút chì của ba bạn, ở dạng gọn nhất.", "Write an expression in terms of p for the TOTAL number of pencils the three children have, in its simplest form."),
          think: [T("Viết số bút của từng bạn theo p trước: Hassan «ít hơn 3» là phép tính gì? Naomi «gấp 4 lần Hassan» – nhớ đặt ngoặc.", "First write each child's pencils in terms of p: Hassan «3 fewer» is which operation? Naomi «4 times Hassan» – remember a bracket."),
            T("Cộng ba biểu thức, mở ngoặc, rồi gộp các số hạng có p và các số hạng là số.", "Add the three expressions, expand the bracket, then collect the p terms and the number terms.")],
          links: [L(2, 1, 0), L(2, 3, 0), L(2, 3, 4)],
          fields: [txt(T("Tổng", "Total"), "6p-15", ["-15+6p", "3(2p-5)", "6p - 15"])],
          answer: A("Jamila: p ; Hassan: p − 3 ; Naomi: 4(p − 3) = 4p − 12. Tổng: p + p − 3 + 4p − 12 = 6p − 15 (hay 3(2p − 5)).",
            "Jamila: p ; Hassan: p − 3 ; Naomi: 4(p − 3) = 4p − 12. Total: p + p − 3 + 4p − 12 = 6p − 15 (or 3(2p − 5)).",
            "Bài 2.1, ý 1: dùng chữ thay số chưa biết; Bài 2.3, ý 1: mở ngoặc 4(p − 3); ý 5: gộp số hạng đồng dạng. Mark scheme: 2 điểm cho biểu thức đúng chưa rút gọn như p + p − 3 + 4(p − 3); 1 điểm khi viết được p − 3 hoặc 4 × (p − 3).",
            "Lesson 2.1, idea 1: letters stand for unknown numbers; Lesson 2.3, idea 1: expand 4(p − 3); idea 5: collect like terms. Mark scheme: 2 marks for a correct unsimplified total such as p + p − 3 + 4(p − 3); 1 mark for p − 3 or 4 × (p − 3).") },
      ] },
    { id: "Q20", topic: T("Bảng các dãy số tuyến tính", "A table of linear sequences"),
      stim: [{ type: "table", caption: T("Năm dãy số tuyến tính (… là ô cần điền; ô của A ở cột 3 bị tô xám, không điền)", "Five linear sequences (… is a cell to fill; A's cell in column 3 is shaded, not filled)"),
        head: [T("Dãy", "Sequence"), T("Bốn số hạng đầu", "First four terms"), T("Liên hệ với dãy A", "How it is related to sequence A"), T("Quy luật từ số hạng này sang số hạng kế", "Term-to-term rule"), T("Số hạng thứ 5", "5th term")],
        rows: [["A", "6, 10, 14, 18, …", T("(tô xám)", "(shaded)"), T("Cộng 4", "Add 4"), "22"],
          ["B", "7, 11, 15, 19, …", T("Cộng 1 vào mỗi số hạng của dãy A", "Add 1 to each term in sequence A"), T("Cộng 4", "Add 4"), "23"],
          ["C", BLANK, BLANK, T("Cộng 4", "Add 4"), "20"],
          ["D", BLANK, T("Nhân đôi mỗi số hạng của dãy A", "Double each term in sequence A"), BLANK, BLANK],
          ["E", "−6, −10, −14, −18, …", BLANK, BLANK, BLANK]] }],
      items: [
        { id: "a", marks: 3, ask: T("Điền các ô trống của ba hàng C, D, E.", "Complete the empty cells in rows C, D and E."),
          think: [T("Hàng C: cũng cộng 4 nhưng số hạng thứ 5 nhỏ hơn của A bao nhiêu? Vậy mọi số hạng của C khác A thế nào?", "Row C: it also adds 4, but how much smaller is its 5th term than A's? So how does every term of C differ from A?"),
            T("Hàng D: nhân đôi 6, 10, 14, 18 và số hạng thứ 5 của A. Khoảng cách giữa hai số hạng liền nhau cũng bị nhân đôi.", "Row D: double 6, 10, 14, 18 and A's 5th term. The gap between neighbouring terms is doubled too."),
            T("Hàng E: so −6, −10, … với 6, 10, …: mỗi số hạng bị đổi gì? Dãy đi lên hay đi xuống?", "Row E: compare −6, −10, … with 6, 10, …: what happened to each term? Does the sequence go up or down?")],
          links: [L(9, 1, 0), L(9, 1, 1), L(9, 1, 4)],
          scheme: [P("Hàng C: 4, 8, 12, 16, … ; trừ 2 ở mỗi số hạng của dãy A", "Row C: 4, 8, 12, 16, … ; subtract 2 from each term of sequence A",
            ["4, 8, 12, 16", "subtract 2", "trừ 2", "take 2", "minus 2", "bớt 2"]),
            P("Hàng D: 12, 20, 28, 36, … ; cộng 8 ; số hạng thứ 5 là 44", "Row D: 12, 20, 28, 36, … ; add 8 ; 5th term 44",
            ["12, 20, 28, 36", "add 8", "cộng 8", "44"]),
            P("Hàng E: nhân mỗi số hạng của A với −1 (đổi thành số âm) ; trừ 4 ; số hạng thứ 5 là −22", "Row E: multiply each term of A by −1 (make it negative) ; subtract 4 ; 5th term −22",
            ["-1", "−1", "negative", "số âm", "subtract 4", "trừ 4", "-22", "−22"])],
          answer: A("C: 4, 8, 12, 16, … | trừ 2 ở mỗi số hạng của A | (cộng 4) | (20). D: 12, 20, 28, 36, … | (nhân đôi) | cộng 8 | 44. E: (−6, −10, …) | nhân mỗi số hạng của A với −1 | trừ 4 | −22.",
            "C: 4, 8, 12, 16, … | subtract 2 from each term of A | (add 4) | (20). D: 12, 20, 28, 36, … | (double) | add 8 | 44. E: (−6, −10, …) | multiply each term of A by −1 | subtract 4 | −22.",
            "Bài 9.1, ý 1: quy luật từ số hạng này sang số hạng kế cho biết cách đi tiếp; ý 2: quy luật có thể là cộng hoặc trừ một số. Thêm 2 vào mỗi số hạng không đổi mức tăng, nhưng nhân đôi thì mức tăng cũng gấp đôi. Mark scheme: 1 điểm mỗi hàng đúng; câu tương đương (như «làm mỗi số hạng thành số âm») được chấp nhận.",
            "Lesson 9.1, idea 1: the term-to-term rule tells you how to go on; idea 2: the rule can add or subtract a number. Adding 2 to every term keeps the step the same, but doubling also doubles the step. Mark scheme: 1 mark for each correct row; equivalent statements (such as «make each term negative») are accepted.") },
      ] },
    { id: "Q21", topic: T("Hỗn số nằm giữa hai số", "A mixed number between two numbers"), items: [
      { id: "a", marks: 1, ask: T("n nằm trong khoảng 3.5 < n < 3 9/16. Tìm một giá trị có thể của n, viết dưới dạng hỗn số.", "n lies in the interval 3.5 < n < 3 9/16. Find a possible value of n, written as a mixed number."),
        think: [T("Viết 3.5 thành hỗn số có mẫu 16. Giữa phần phân số của hai số còn chỗ cho một phân số mẫu 16 không?", "Write 3.5 as a mixed number with denominator 16. Is there room for a sixteenth between the two fractional parts?"),
          T("Nếu không có chỗ, đổi cả hai sang mẫu lớn hơn (gấp đôi mẫu) để có phân số nằm giữa.", "If there is no room, change both to a bigger denominator (double it) to find a fraction in between.")],
        links: [L(7, 2, 0), L(7, 2, 1), L(2, 6, 2)],
        scheme: [P("Một hỗn số lớn hơn hẳn 3 1/2 và nhỏ hơn hẳn 3 9/16, ví dụ 3 17/32", "A mixed number strictly greater than 3 1/2 and strictly less than 3 9/16, e.g. 3 17/32",
          ["17/32", "33/64", "35/64", "/32", "/64"])],
        answer: A("3.5 = 3 8/16 = 3 16/32 và 3 9/16 = 3 18/32. Ở giữa có 3 17/32, nên n = 3 17/32 (những hỗn số khác như 3 33/64 cũng đúng).",
          "3.5 = 3 8/16 = 3 16/32 and 3 9/16 = 3 18/32. In between is 3 17/32, so n = 3 17/32 (other mixed numbers such as 3 33/64 are also right).",
          "Bài 7.2, ý 1: quy đồng mẫu để so sánh; ý 2: so phần nguyên trước rồi so phần phân số. Bài 2.6, ý 3: dấu < không lấy hai đầu mút. Mark scheme: mọi hỗn số n với 3.5 < n < 3 9/16.",
          "Lesson 7.2, idea 1: use a common denominator to compare; idea 2: compare whole parts first, then the fractions. Lesson 2.6, idea 3: < does not include the end points. Mark scheme: any mixed number n with 3.5 < n < 3 9/16.") },
    ] },
    { id: "Q22", topic: T("Bất đẳng thức tương đương", "Equivalent inequalities"), items: [
      { id: "a", marks: 1, ask: T("Bất đẳng thức nào tương đương với x ≤ 4?", "Which inequality is equivalent to x ≤ 4?"),
        think: [T("Giải từng bất đẳng thức cho x đứng một mình, giống như giải phương trình.", "Solve each inequality to get x on its own, like solving an equation."),
          T("Kết quả phải giống HẲN x ≤ 4: cả số 4 lẫn dấu ≤ (có dấu bằng). Dấu < hay ≥ đều khác.", "The result must match x ≤ 4 EXACTLY: both the 4 and the ≤ sign (with the equals). A < or ≥ is different.")],
        links: [L(2, 6, 4), L(2, 6, 0)], fields: [mc(T("Tương đương", "Equivalent"), ["x − 1 ≤ 5", "2x < 8", "x < 5", "x + 1 ≤ 5", "x − 3 ≥ 1"], 3)],
        answer: A("x − 1 ≤ 5 → x ≤ 6 ; 2x < 8 → x < 4 ; x < 5 ; x + 1 ≤ 5 → x ≤ 4 ✓ ; x − 3 ≥ 1 → x ≥ 4. Chỉ x + 1 ≤ 5 tương đương.",
          "x − 1 ≤ 5 → x ≤ 6 ; 2x < 8 → x < 4 ; x < 5 ; x + 1 ≤ 5 → x ≤ 4 ✓ ; x − 3 ≥ 1 → x ≥ 4. Only x + 1 ≤ 5 is equivalent.",
          "Bài 2.6, ý 5: cộng, trừ, nhân (số dương) cùng một số vào hai vế cho bất đẳng thức tương đương; ý 1: ≤ khác < và khác ≥.",
          "Lesson 2.6, idea 5: adding, subtracting or multiplying both sides by the same (positive) number gives an equivalent inequality; idea 1: ≤ is not the same as < or ≥.") },
    ] },
    { id: "Q23", topic: T("Thứ tự phép tính với bình phương và căn bậc hai", "Order of operations with squares and square roots"), items: [
      { id: "a", marks: 2, ask: T("Tính 11² − 5 × 2.6 + √(9² + 63) (không dùng máy tính).", "Work out 11² − 5 × 2.6 + √(9² + 63) (no calculator)."),
        think: [T("Dấu căn giống như dấu ngoặc: tính biểu thức bên trong trước, rồi lấy căn. Kết quả bên trong là một số chính phương quen thuộc.", "The root sign works like a bracket: work out the inside first, then take the root. The inside is a familiar square number."),
          T("Còn lại: bình phương trước, rồi nhân, cuối cùng mới cộng trừ từ trái sang phải.", "For the rest: square first, then multiply, and add or subtract last, from left to right."),
          T("5 × 2.6: nhân với 5 giống nhân 10 rồi chia đôi.", "5 × 2.6: multiplying by 5 is like multiplying by 10 and halving.")],
        links: [L(1, 2, 4), L(1, 3, 0), L(1, 4, 0)], fields: [num("=", 120)],
        answer: A("11² = 121 ; 5 × 2.6 = 13 ; 9² + 63 = 81 + 63 = 144 , √144 = 12 ; 121 − 13 + 12 = 120", "11² = 121 ; 5 × 2.6 = 13 ; 9² + 63 = 81 + 63 = 144 , √144 = 12 ; 121 − 13 + 12 = 120",
          "Bài 1.2, ý 5: ngoặc (cả phần dưới dấu căn), lũy thừa, nhân chia, rồi cộng trừ; Bài 1.3, ý 1: √ lấy căn dương. Mark scheme: 1 điểm khi đúng hai trong ba giá trị 121, 13, 12 (hay √144).",
          "Lesson 1.2, idea 5: brackets (including what is under the root), powers, × ÷, then + −; Lesson 1.3, idea 1: √ means the positive root. Mark scheme: 1 mark for two of 121, 13 and 12 (or √144) correct.") },
    ] },
    { id: "Q24", topic: T("Cắt dây: ước chung lớn nhất", "Cutting string: highest common factor"),
      stim: [TXT("Rajiv có hai sợi dây dài 240 cm và 168 cm. Bạn cắt cả hai sợi thành các đoạn nhỏ dài bằng nhau (không thừa).", "Rajiv has two pieces of string, 240 cm and 168 cm long. He cuts both into smaller pieces that are all the same length (nothing left over).")],
      items: [
        { id: "a", marks: 3, ask: T("Mỗi đoạn nhỏ dài nhất có thể là bao nhiêu cm?", "What is the greatest possible length of each smaller piece (cm)?"),
          think: [T("Độ dài mỗi đoạn phải chia hết cả hai độ dài. «Dài nhất có thể» gợi đến ước chung nào?", "The piece length must divide both lengths exactly. «Greatest possible» points to which common factor?"),
            T("Viết mỗi số thành tích các thừa số nguyên tố (dùng sơ đồ cây).", "Write each number as a product of prime factors (use a factor tree)."),
            T("Lấy các thừa số nguyên tố chung với số mũ NHỎ hơn rồi nhân lại.", "Take the common prime factors with the SMALLER power and multiply them.")],
          links: [L(1, 1, 3), L(1, 1, 1), L(1, 1, 2)], fields: [num(T("Độ dài", "Length"), 24, 0, "cm")],
          answer: A("240 = 2⁴ × 3 × 5 ; 168 = 2³ × 3 × 7. Thừa số chung: 2³ × 3 = 8 × 3 = 24 . Mỗi đoạn dài nhất 24 cm (240 ÷ 24 = 10 đoạn, 168 ÷ 24 = 7 đoạn).",
            "240 = 2⁴ × 3 × 5 ; 168 = 2³ × 3 × 7. Common factors: 2³ × 3 = 8 × 3 = 24 . The longest piece is 24 cm (240 ÷ 24 = 10 pieces, 168 ÷ 24 = 7 pieces).",
            "Bài 1.1, ý 4: ƯCLN lấy thừa số nguyên tố chung với số mũ nhỏ nhất; ý 2–3: sơ đồ cây và viết gọn bằng số mũ. Mark scheme: 2 điểm khi viết đúng cả hai số thành tích thừa số nguyên tố (hoặc được 2³ × 3); 1 điểm khi đúng một số.",
            "Lesson 1.1, idea 4: the HCF takes the common prime factors with the smallest power; ideas 2–3: factor trees and index form. Mark scheme: 2 marks for both numbers correctly written as products of primes (or 2³ × 3 as the answer); 1 mark for one of them.") },
      ] },
    { id: "Q25", topic: T("Biểu đồ thân–lá và so sánh trung vị", "Stem-and-leaf diagram and comparing medians"),
      stim: [TXT("Tháng Sáu, 11 người thi nhảy xa. Khoảng cách mỗi người nhảy (mét): 2.6 ; 2.4 ; 3.6 ; 2.8 ; 4.2 ; 3.8 ; 5.1 ; 3.0 ; 4.5 ; 3.3 ; 4.6",
        "In June, eleven people take part in a long jump competition. The distance each person jumps (metres): 2.6 ; 2.4 ; 3.6 ; 2.8 ; 4.2 ; 3.8 ; 5.1 ; 3.0 ; 4.5 ; 3.3 ; 4.6")],
      items: [
        { id: "a", marks: 3, ask: T("Vẽ biểu đồ thân–lá cho dữ liệu này. Đề đã cho sẵn các thân 2, 3, 4, 5 và một ô để viết khóa (key).", "Draw a stem-and-leaf diagram for these data. The paper already gives the stems 2, 3, 4, 5 and a box for the key."),
          think: [T("Thân là phần nguyên (số mét), lá là chữ số sau dấu chấm. Mỗi số chỉ ghi một lá.", "The stem is the whole number of metres, the leaf is the digit after the point. Each value gives one leaf."),
            T("Ghi xong, sắp các lá mỗi hàng theo thứ tự tăng dần, rồi đếm lại đủ 11 lá.", "When done, put each row's leaves in increasing order and count that there are 11 leaves."),
            T("Khóa phải cho biết một thân và lá đọc thành số nào – có dấu thập phân và đơn vị.", "The key must show what one stem and leaf mean as a number – with the decimal point and the unit.")],
          links: [L(16, 3, 0), L(16, 3, 1), L(16, 3, 4)],
          scheme: [P("Đủ 11 giá trị, mỗi lá ở đúng hàng của nó", "All 11 values, each leaf in its correct row", ["11", "2 |", "3 |", "4 |", "5 |"]),
            P("Lá theo thứ tự tăng dần: 2 | 4 6 8 ; 3 | 0 3 6 8 ; 4 | 2 5 6 ; 5 | 1", "Leaves in order: 2 | 4 6 8 ; 3 | 0 3 6 8 ; 4 | 2 5 6 ; 5 | 1", ["4 6 8", "0 3 6 8", "2 5 6"]),
            P("Có khóa đúng, ví dụ 2 | 4 nghĩa là 2.4 m (dấu thập phân nằm trong khóa)", "A correct key, e.g. 2 | 4 means 2.4 m (the decimal point is in the key)", ["key", "khóa", "represents", "nghĩa là", "means", "2.4 m", "2,4 m"])],
          answer: A("2 | 4 6 8\n3 | 0 3 6 8\n4 | 2 5 6\n5 | 1\nKhóa: 2 | 4 nghĩa là 2.4 m", "2 | 4 6 8\n3 | 0 3 6 8\n4 | 2 5 6\n5 | 1\nKey: 2 | 4 represents 2.4 m",
            "Bài 16.3, ý 1: thân là chữ số đầu, lá là chữ số cuối, luôn có khóa; ý 2: lá sắp tăng dần; ý 5: khóa có thể là số thập phân (4 | 7 nghĩa là 4.7). Mark scheme: 2 điểm cho biểu đồ đủ 11 số đúng thứ tự (1 điểm nếu lá đúng nhưng chưa sắp, hoặc đúng hai hàng) + 1 điểm cho khóa đúng; dấu chấm phải ở khóa, không ở thân.",
            "Lesson 16.3, idea 1: the stem is the first digit, the leaf the last, always with a key; idea 2: leaves in increasing order; idea 5: a key can be a decimal (4 | 7 means 4.7). Mark scheme: 2 marks for all 11 values in order (1 mark if the leaves are right but not ordered, or two rows right) + 1 mark for a correct key; the decimal point goes in the key, not in the stems.") },
        { id: "b", marks: 2, ask: T("Tháng Tám, cũng 11 người đó thi lại; trung vị khoảng cách là 4.1 m. Viết một câu so sánh khoảng cách nhảy tháng Sáu với tháng Tám, có dùng số liệu thống kê làm dẫn chứng.",
          "In August the same eleven people compete again; the median distance is 4.1 m. Write a comparison between the June and August distances, using statistics to support it."),
          think: [T("Tìm trung vị tháng Sáu: 11 giá trị đã sắp xếp thì giá trị giữa là giá trị thứ mấy?", "Find June's median: with 11 ordered values, which position is the middle one?"),
            T("So hai trung vị, rồi nói điều đó có ý nghĩa gì về người nhảy (xa hơn hay gần hơn, tính trung bình). Phải ghi cả hai con số.", "Compare the two medians, then say what it means for the jumpers (further or shorter, on average). Write both numbers.")],
          links: [L(16, 6, 2), L(16, 3, 3), L(16, 3, 2)],
          scheme: [P("Tính đúng trung vị tháng Sáu là 3.6 m (giá trị thứ 6)", "Finds the June median correctly: 3.6 m (the 6th value)", ["3.6", "3,6"]),
            P("So sánh có từ so sánh: tháng Tám nhảy xa hơn (tính trung bình) vì trung vị 4.1 m lớn hơn 3.6 m", "A comparison with a comparing word: they jumped further (on average) in August, since the median 4.1 m is greater than 3.6 m",
            ["further", "xa hơn", "higher", "cao hơn", "greater", "lớn hơn", "lower", "thấp hơn", "4.1", "4,1"])],
          answer: A("Trung vị tháng Sáu là giá trị thứ 6: 3.6 m. Tháng Tám trung vị 4.1 m > 3.6 m, nên tính trung bình mọi người nhảy xa hơn vào tháng Tám.",
            "June's median is the 6th value: 3.6 m. August's median is 4.1 m > 3.6 m, so on average the people jumped further in August.",
            "Bài 16.6, ý 3: so sánh hai tập dữ liệu bằng một số trung bình (trung vị) và nói bên nào cao hơn; Bài 16.3, ý 4: đếm tới giá trị giữa. Mark scheme: 2 điểm cho so sánh đúng kèm giá trị; 1 điểm nếu chỉ so sánh mà không ghi trung vị, hoặc chỉ ghi trung vị 3.6 m mà không so sánh.",
            "Lesson 16.6, idea 3: compare two data sets with an average (the median) and say which is higher; Lesson 16.3, idea 4: count to the middle value. Mark scheme: 2 marks for a correct comparison with values; 1 mark for a comparison without the median, or for the 3.6 m median without a comparison.") },
      ] },
    { id: "Q26", topic: T("Phản xạ hình vuông qua trục y", "Reflecting a square in the y-axis"),
      stim: [SVG(Q26_SQ, "Hình vuông ABCD (A dưới trái, B dưới phải, C trên phải, D trên trái)", "Square ABCD (A bottom left, B bottom right, C top right, D top left)"),
        TXT("ABCD được vẽ trên lưới tọa độ với A ở (2, 1) và C ở (6, 5). Phản xạ ABCD qua trục y được hình vuông A′B′C′D′. Đề cho năm điểm: (3, −3), (−2, 3), (−5, 6), (−3, 3), (−2, 5).",
          "ABCD is drawn on a grid with A at (2, 1) and C at (6, 5). ABCD is reflected in the y-axis to make square A′B′C′D′. The paper gives five points: (3, −3), (−2, 3), (−5, 6), (−3, 3), (−2, 5).")],
      items: [
        { id: "a", marks: 2, ask: T("Mỗi điểm nằm ở đâu so với hình vuông A′B′C′D′?", "Where is each point compared with square A′B′C′D′?"),
          think: [T("Tìm bốn đỉnh của ABCD trước: A và C là hai đỉnh đối nhau, B và D lấy x của đỉnh này và y của đỉnh kia.", "First find all four corners of ABCD: A and C are opposite corners; B and D take the x of one and the y of the other."),
            T("Phản xạ qua trục y: tọa độ nào đổi dấu, tọa độ nào giữ nguyên?", "Reflecting in the y-axis: which coordinate changes sign, which stays the same?"),
            T("Hình vuông ảnh chiếm x từ … đến …, y từ … đến … Một điểm ở trên cạnh khi một tọa độ bằng đúng giá trị biên.", "The image covers x from … to … and y from … to … A point is on an edge when one coordinate is exactly a boundary value.")],
          links: [L(14, 4, 2), L(14, 4, 0), L(14, 4, 1)],
          fields: [mc("(3, −3)", PLACE, 1), mc("(−2, 3)", PLACE, 3), mc("(−5, 6)", PLACE, 1), mc("(−3, 3)", PLACE, 0), mc("(−2, 5)", PLACE, 2)],
          answer: A("ABCD: A(2, 1), B(6, 1), C(6, 5), D(2, 5). Qua trục y: x đổi dấu → A′(−2, 1), B′(−6, 1), C′(−6, 5), D′(−2, 5); hình vuông ảnh có −6 ≤ x ≤ −2 và 1 ≤ y ≤ 5. Bên trong: (−3, 3). Bên ngoài: (3, −3) và (−5, 6). Đỉnh: (−2, 5). Trên cạnh: (−2, 3).",
            "ABCD: A(2, 1), B(6, 1), C(6, 5), D(2, 5). In the y-axis x changes sign → A′(−2, 1), B′(−6, 1), C′(−6, 5), D′(−2, 5); the image has −6 ≤ x ≤ −2 and 1 ≤ y ≤ 5. Inside: (−3, 3). Outside: (3, −3) and (−5, 6). Vertex: (−2, 5). On an edge: (−2, 3).",
            "Bài 14.4, ý 3: phản xạ qua x = a thì giữ y, x′ = 2a − x; với trục y (a = 0) thì x′ = −x. Mark scheme: 2 điểm khi cả năm điểm đúng chỗ, 1 điểm khi đúng ba hoặc bốn.",
            "Lesson 14.4, idea 3: reflecting in x = a keeps y and gives x′ = 2a − x; for the y-axis (a = 0), x′ = −x. Mark scheme: 2 marks for all five points placed correctly, 1 mark for three or four.") },
      ] },
    { id: "Q27", topic: T("Hai căn bậc hai của một số", "The two square roots of a number"),
      stim: [TXT("Lily nghĩ một số. Bạn bình phương số đó và được 4.6225. Có hai số Lily có thể đã nghĩ.", "Lily thinks of a number. She squares it and gets 4.6225. There are two numbers she could be thinking of.")],
      items: [
        { id: "a", marks: 1, ask: T("Viết TỔNG của hai số đó.", "Write down the SUM of these two numbers."),
          think: [T("Vì sao lại có HAI số? Bình phương của một số âm và của số dương tương ứng có khác nhau không?", "Why are there TWO numbers? Is the square of a negative number different from the square of the matching positive one?"),
            T("Hai số đó liên hệ với nhau thế nào? Cộng chúng lại – bạn có cần biết chính xác căn bậc hai không?", "How are the two numbers related? Add them – do you even need the exact square root?")],
          links: [L(1, 3, 0), L(1, 3, 3)], fields: [num(T("Tổng", "Sum"), 0)],
          answer: A("Hai số là 2.15 và −2.15 (vì 2.15² = 4.6225 và (−2.15)² = 4.6225). Tổng: 2.15 + (−2.15) = 0 (hai số đối nhau triệt tiêu).", "The two numbers are 2.15 and −2.15 (since 2.15² = 4.6225 and (−2.15)² = 4.6225). Sum: 2.15 + (−2.15) = 0 (opposite numbers cancel out).",
            "Bài 1.3, ý 1: mỗi số dương có hai căn bậc hai đối nhau (5 và −5), nên tổng của chúng luôn bằng 0 – không cần tính căn.",
            "Lesson 1.3, idea 1: every positive number has two square roots that are opposites (5 and −5), so their sum is always 0 – no need to work out the root.") },
      ] },
  ] });
})();

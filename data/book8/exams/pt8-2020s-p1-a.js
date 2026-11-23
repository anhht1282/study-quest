// 📝 Cambridge Lower Secondary Progression Test (sample test for the 2020 curriculum), Mathematics Stage 8, Paper 1
// (UCLES 2020, specimen, 50 marks, 1 hour, no calculator). Real specimen paper: docs/exams/math8/stage8_2020s_p1_qp.pdf
// + stage8_2020s_p1_ms.pdf. Format: EXAM_GUIDE.md. This file: questions 1–11 (part "a").
// Questions 12–20 live in pt8-2020s-p1-b.js. Key terms: glossary-pt8-2020s-p1.js (+ the shared glossaries).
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

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "pt8-2020s-p1"; });
  if (!ex) { ex = { id: "pt8-2020s-p1", book: "8", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Progression Test Toán Stage 8 – Paper 1 (đề mẫu 2020)", "Progression Test Maths Stage 8 – Paper 1 (specimen paper, 2020)");
  ex.note = T("Đề mẫu của Cambridge (chương trình 2020): 20 câu, 50 điểm, 1 giờ, KHÔNG dùng máy tính. Cần dụng cụ hình học (giấy can không bắt buộc).",
    "A Cambridge specimen paper (2020 curriculum): 20 questions, 50 marks, 1 hour, NO calculator. You need geometrical instruments (tracing paper optional).");

  // ---- Redrawn figures (line drawings in currentColor so they follow the theme) ----
  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size, italic) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + (italic ? " font-style='italic'" : "") + ">" + s + "</text>";
  };

  // Q3: two parallel lines (arrows) crossed by one straight line; x at the upper crossing (between the parallels, left
  // of the crossing line), y at the lower crossing (between the parallels, right of the crossing line)
  const Q3_LINES = SVG0(400, 205) +
    "<path d='M20 30 L330 74 M20 140 L330 184 M60 198 L300 8'/>" +
    "<path d='M150.9 53.6 L159.5 49.8 L152.3 43.7 M181.9 168 L190.5 164.2 L183.3 158.1'/>" +
    "<path d='M214.1 57.5 A20 20 0 0 0 218.2 72.8'/>" + tx(203, 75, "x", "middle", 14, true) +
    "<path d='M135.8 156.4 A20 20 0 0 0 131.7 141.2'/>" + tx(147, 151, "y", "middle", 14, true) +
    tx(395, 110, "NOT TO", "end", 11) + tx(395, 125, "SCALE", "end", 11) + "</svg>";

  // Q5: pentagon P (shaded) and pentagon Q on a grid, x from −4 to 10, y from 0 to 10
  const Q5_GRID = (function () {
    const G = 22, ox = 118, oy = 235;
    const px = function (x) { return ox + x * G; };
    const py = function (y) { return oy - y * G; };
    let s = SVG0(375, 262) + "<g stroke-width='0.6' stroke-dasharray='2 3'>";
    for (let x = -4; x <= 10; x++) s += "<path d='M" + px(x) + " " + py(0) + " V" + py(10) + "'/>";
    for (let y = 0; y <= 10; y++) s += "<path d='M" + px(-4) + " " + py(y) + " H" + px(10) + "'/>";
    s += "</g><path d='M" + px(-4) + " " + oy + " H" + (px(10) + 14) + " M" + ox + " " + oy + " V" + (py(10) - 14) + "'/>";
    s += "<path d='M" + (px(10) + 14) + " " + oy + " l-7 -4 v8 z M" + ox + " " + (py(10) - 14) + " l-4 7 h8 z' fill='currentColor'/>";
    for (let x = -4; x <= 10; x++) if (x !== 0) s += tx(px(x), oy + 15, String(x).replace("-", "−"), "middle", 10);
    for (let y = 1; y <= 10; y++) s += tx(ox - 4, py(y) + 4, String(y), "end", 10);
    s += tx(ox - 5, oy + 15, "0", "end", 10) + tx(px(10) + 18, oy + 4, "x", "start", 13, true) + tx(ox + 6, py(10) - 10, "y", "start", 13, true);
    const poly = function (pts) { return pts.map(function (p) { return px(p[0]) + "," + py(p[1]); }).join(" "); };
    s += "<polygon points='" + poly([[1, 1], [2, 1], [5, 2], [2, 3], [1, 2]]) + "' fill='currentColor' fill-opacity='0.25'/>";
    s += "<polygon points='" + poly([[-3, 3], [0, 3], [9, 6], [0, 9], [-3, 6]]) + "'/>";
    return s + tx(px(2.4), py(1.8), "P", "middle", 13, true) + tx(px(1.5), py(5.3), "Q", "middle", 13, true) + "</svg>";
  })();

  const TF = [T("Đúng", "True"), T("Sai", "False")];

  ex.parts.push({ id: "a", order: 1, title: T("Câu 1–11", "Questions 1–11"), questions: [
    { id: "Q1", topic: T("Nhân hai số âm", "Multiplying two negative numbers"), items: [
      { id: "a", marks: 1, ask: T("Tính −9 × −12 (không dùng máy tính).", "Work out −9 × −12 (no calculator)."),
        think: [T("Quyết định dấu trước: âm nhân âm cho kết quả âm hay dương?", "Decide the sign first: is negative × negative positive or negative?"),
          T("Rồi nhân hai số không dấu: 9 × 12 = 9 × 10 + 9 × 2.", "Then multiply without the signs: 9 × 12 = 9 × 10 + 9 × 2.")],
        links: [L(1, 2, 1)], fields: [num("=", 108)],
        answer: A("Âm × âm = dương; 9 × 12 = 90 + 18 = 108 . Vậy −9 × −12 = 108", "Negative × negative = positive; 9 × 12 = 90 + 18 = 108 . So −9 × −12 = 108",
          "Bài 1.2, ý 2: âm × âm = dương (ví dụ −5 × −2 = 10). Ở đây chỉ cần nhân 9 × 12 rồi giữ dấu dương.",
          "Lesson 1.2, idea 2: negative × negative = positive (e.g. −5 × −2 = 10). Here you just multiply 9 × 12 and keep a plus sign.") },
    ] },
    { id: "Q2", topic: T("Xác suất của biến cố đối", "Probability of an event not happening"),
      stim: [TXT("Một vòng quay màu (spinner): xác suất quay được màu xanh là 0.4", "A spinner: the probability of spinning blue is 0.4")],
      items: [
        { id: "a", marks: 1, ask: T("Tìm xác suất quay KHÔNG được màu xanh.", "Find the probability of NOT spinning blue."),
          think: [T("Hoặc quay được xanh, hoặc không: hai khả năng này cộng lại phải bằng bao nhiêu?", "Either it lands on blue or it does not: what must these two probabilities add up to?"),
            T("Lấy tổng đó trừ đi xác suất được xanh.", "Take that total and subtract the probability of blue.")],
          links: [L(13, 1, 1), L(13, 1, 0)],
          fields: [txt(T("P(không xanh)", "P(not blue)"), "0.6", ["0,6", "3/5", "6/10", "60%", ".6", "0.60"])],
          answer: A("P(không xanh) = 1 − 0,4 = 0.6 (hoặc 3/5, 60%)", "P(not blue) = 1 − 0.4 = 0.6 (or 3/5, 60%)",
            "Bài 13.1, ý 2: P(A không xảy ra) = 1 − P(A). Ý 1: tổng xác suất mọi kết quả bằng 1. Mark scheme chấp nhận 0.6, 60% hoặc 3/5.",
            "Lesson 13.1, idea 2: P(not A) = 1 − P(A). Idea 1: the probabilities of all outcomes add up to 1. The mark scheme accepts 0.6, 60% or 3/5.") },
      ] },
    { id: "Q3", topic: T("Góc tạo bởi hai đường song song và một đường cắt", "Angles at a pair of parallel lines"),
      stim: [SVG(Q3_LINES, "Một đường thẳng cắt hai đường song song (có mũi tên); góc x ở giao điểm trên, góc y ở giao điểm dưới (không đúng tỉ lệ)",
        "A straight line crosses two parallel lines (arrows); angle x at the upper crossing, angle y at the lower one (not to scale)"),
      TXT("Góc x và góc y đều là góc nhọn.", "Angle x and angle y are both acute angles.")],
      items: [
        { id: "a", marks: 1, ask: T("Viết MỘT cặp giá trị có thể có của góc x và góc y (đơn vị độ).", "Write down ONE possible pair of values for angle x and angle y (in degrees)."),
          think: [T("Nhìn vị trí: x và y cùng nằm giữa hai đường song song nhưng ở hai phía của đường cắt. Với hai đường song song, hai góc ở vị trí như vậy có quan hệ gì về số đo?", "Look at the positions: x and y are both between the parallel lines but on opposite sides of the crossing line. With parallel lines, how are the sizes of two such angles related?"),
            T("Góc nhọn là góc nhỏ hơn bao nhiêu độ? Chọn một số đo thỏa cả hai điều kiện.", "An acute angle is less than how many degrees? Pick a size that fits both conditions.")],
          links: [L(5, 1, 2)],
          scheme: [P("Hai góc có CÙNG số đo và đều nhỏ hơn 90° (ví dụ x = 50°, y = 50°)", "Two angles with the SAME value, both less than 90° (e.g. x = 50°, y = 50°)",
            ["bằng nhau", "equal", "same", "giống", "x = y", "x=y"])],
          answer: A("Ví dụ x = 50°, y = 50°. Bất kỳ cặp nào có x = y và nhỏ hơn 90° đều đúng.",
            "For example x = 50°, y = 50°. Any pair with x = y and less than 90° is correct.",
            "Bài 5.1, ý 3: góc so le trong (hình chữ Z) bằng nhau, nên x = y; đề nói hai góc đều nhọn nên mỗi góc phải nhỏ hơn 90°. Mark scheme: hai góc nhỏ hơn 90° có cùng giá trị.",
            "Lesson 5.1, idea 3: alternate angles (Z shape) are equal, so x = y; the paper says both are acute, so each must be under 90°. Mark scheme: two angles under 90° with the same value.") },
        { id: "b", marks: 1, ask: T("Chọn mô tả đúng nhất cho cặp góc x và y.", "Choose the best description of angle x and angle y."),
          think: [T("Chữ X, chữ F hay chữ Z? Lần theo hai đường song song và đường cắt nối x với y.", "An X, an F or a Z? Trace the parallel lines and the crossing line that join x to y."),
            T("Hai góc đối đỉnh phải nằm ở CÙNG một giao điểm. x và y có ở cùng giao điểm không?", "Vertically opposite angles sit at the SAME crossing. Are x and y at the same crossing?"),
            T("Góc đồng vị nằm ở cùng vị trí (cùng phía trên/dưới, cùng bên trái/phải) ở hai giao điểm. x và y có như vậy không?", "Corresponding angles are in the same position (same side above/below, same side left/right) at the two crossings. Are x and y like that?")],
          links: [L(5, 1, 2), L(5, 1, 1), L(5, 1, 0)],
          fields: [mc(T("x và y là", "x and y are"), [T("góc đồng vị", "corresponding"), T("góc đối đỉnh", "vertically opposite"), T("góc so le trong", "alternate"), T("song song", "parallel")], 2)],
          answer: A("So le trong: cả x và y nằm giữa hai đường song song, ở hai phía khác nhau của đường cắt (hình chữ Z).",
            "Alternate: x and y are both between the parallel lines, on opposite sides of the crossing line (a Z shape).",
            "Bài 5.1, ý 3: góc so le trong nằm giữa hai đường song song, tạo hình chữ Z. Đồng vị (chữ F) phải cùng vị trí; đối đỉnh (chữ X) phải cùng giao điểm; 'song song' là tên của đường, không phải của góc.",
            "Lesson 5.1, idea 3: alternate angles lie between the parallels and make a Z. Corresponding (F) must be in the same position; vertically opposite (X) must be at the same crossing; 'parallel' describes lines, not angles.") },
      ] },
    { id: "Q4", topic: T("Bình phương và căn bậc hai", "Squares and square roots"),
      stim: [TXT("Chen chọn một số, bình phương số đó và được 144.", "Chen picks a number, squares it and gets 144.")],
      items: [
        { id: "a", marks: 1, ask: T("Viết HAI giá trị có thể có của số Chen chọn lúc đầu.", "Write down the TWO possible values of the number Chen started with."),
          think: [T("Số nào nhân với chính nó ra 144? Thử với 10 × 10 và 15 × 15 để khoanh vùng.", "Which number times itself makes 144? Try 10 × 10 and 15 × 15 to narrow it down."),
            T("Một số âm bình phương lên có thể ra số dương không? Vậy còn giá trị thứ hai nào?", "Can a negative number squared give a positive answer? So what is the second value?")],
          links: [L(1, 3, 0), L(1, 2, 1)],
          fields: [txt(T("Hai số (cách nhau bằng dấu phẩy)", "Two numbers (separate with a comma)"), "12,-12", ["-12,12", "±12", "+-12", "+12,-12", "-12,+12"])],
          answer: A("12 × 12 = 144 và (−12) × (−12) = 144, nên số ban đầu là 12 hoặc −12 (±12).",
            "12 × 12 = 144 and (−12) × (−12) = 144, so the starting number is 12 or −12 (±12).",
            "Bài 1.3, ý 1: 5² = 25 và (−5)² = 25 nên 25 có hai căn bậc hai là 5 và −5; tương tự 144 có hai căn bậc hai. Mark scheme: cần cả 12 và −12.",
            "Lesson 1.3, idea 1: 5² = 25 and (−5)² = 25, so 25 has two square roots, 5 and −5; in the same way 144 has two. Mark scheme: both 12 and −12 are needed.") },
      ] },
    { id: "Q5", topic: T("Biến hình trên lưới tọa độ", "A transformation on a coordinate grid"),
      stim: [SVG(Q5_GRID, "Hai ngũ giác P (tô đậm) và Q trên lưới tọa độ. Đỉnh của P: (1, 1), (2, 1), (5, 2), (2, 3), (1, 2). Đỉnh của Q: (−3, 3), (0, 3), (9, 6), (0, 9), (−3, 6).",
        "Two pentagons, P (shaded) and Q, on a coordinate grid. Vertices of P: (1, 1), (2, 1), (5, 2), (2, 3), (1, 2). Vertices of Q: (−3, 3), (0, 3), (9, 6), (0, 9), (−3, 6)."),
      TXT("Một phép biến hình duy nhất biến P thành Q.", "One single transformation maps P onto Q.")],
      items: [
        { id: "a", marks: 1, ask: T("Viết tên loại phép biến hình đó.", "Write down the type of transformation."),
          think: [T("So sánh kích thước: P và Q cùng cỡ hay một hình lớn hơn hình kia?", "Compare the sizes: are P and Q the same size, or is one bigger than the other?"),
            T("Tịnh tiến, đối xứng trục và phép quay giữ nguyên kích thước. Phép biến hình nào làm hình to ra nhưng giữ nguyên hình dạng và các góc?", "Translations, reflections and rotations keep the size. Which transformation makes a shape bigger but keeps its shape and its angles?")],
          links: [Q(14, 6, 0), L(14, 3, 0)],
          fields: [txt(T("Loại phép biến hình", "Type of transformation"), "enlargement", ["enlarge", "phóng to", "phép phóng to", "phep phong to", "enlargment"])],
          answer: A("Phép phóng to (enlargement): Q có cùng hình dạng với P nhưng mọi cạnh dài gấp lên.",
            "An enlargement: Q has the same shape as P but every side is longer.",
            "Bài 14.6, ý 1: phép phóng to nhân mọi độ dài với cùng một hệ số; hình ảnh đồng dạng với vật (cùng hình dạng, các góc không đổi). Tịnh tiến, đối xứng, quay đều giữ nguyên kích thước.",
            "Lesson 14.6, idea 1: an enlargement multiplies every length by the same number; the image is similar to the object (same shape, same angles). Translations, reflections and rotations keep the size.") },
        { id: "b", marks: 1, ask: T("Viết hệ số tỉ lệ (scale factor).", "Write down the scale factor."),
          think: [T("Chọn một cạnh dễ đếm ô, ví dụ cạnh thẳng đứng bên trái của P, và cạnh tương ứng của Q.", "Pick a side that is easy to count, e.g. the vertical left-hand side of P, and the matching side of Q."),
            T("Cạnh của Q dài gấp mấy lần cạnh của P? Kiểm tra lại với một cạnh nằm ngang.", "How many times longer is Q's side than P's? Check with a horizontal side too.")],
          links: [L(14, 6, 4), L(14, 6, 0)], fields: [num(T("Hệ số tỉ lệ", "Scale factor"), 3)],
          answer: A("Cạnh trái của P dài 1 ô, của Q dài 3 ô; cạnh đáy của P dài 1 ô, của Q dài 3 ô. Hệ số tỉ lệ = 3 ÷ 1 = 3",
            "P's left side is 1 square, Q's is 3 squares; P's bottom side is 1 square, Q's is 3 squares. Scale factor = 3 ÷ 1 = 3",
            "Bài 14.6, ý 5: hệ số tỉ lệ = độ dài ảnh ÷ độ dài vật. Mọi cạnh của Q đều gấp 3 lần cạnh tương ứng của P (đỉnh (5, 2) của P ứng với đỉnh (9, 6) của Q).",
            "Lesson 14.6, idea 5: scale factor = image length ÷ object length. Every side of Q is 3 times the matching side of P (P's vertex (5, 2) goes to Q's vertex (9, 6)).") },
      ] },
    { id: "Q6", topic: T("Lập biểu thức theo n", "Writing expressions in terms of n"),
      stim: [TXT("Ba bạn có kẹo. Carlos có n cái kẹo. Angelique có số kẹo bằng một nửa của Carlos. Safia có nhiều hơn Angelique 4 cái.",
        "Three friends have some sweets. Carlos has n sweets. Angelique has half as many sweets as Carlos. Safia has 4 more sweets than Angelique.")],
      items: [
        { id: "a", marks: 1, ask: T("Viết biểu thức theo n cho số kẹo của Angelique.", "Write an expression in terms of n for the number of sweets Angelique has."),
          think: [T("'Một nửa' của một số nghĩa là làm phép tính gì với số đó?", "'Half of' a number means doing which operation to it?"),
            T("Viết phép chia dưới dạng phân số với n ở trên.", "Write the division as a fraction with n on top.")],
          links: [L(2, 1, 3), L(2, 1, 0)],
          fields: [txt(T("Angelique", "Angelique"), "n/2", ["n÷2", "1/2n", "½n", "0.5n", "0,5n", "(1/2)n", "n×1/2"])],
          answer: A("Angelique có n/2 cái kẹo (cũng có thể viết n ÷ 2 hoặc ½n).", "Angelique has n/2 sweets (n ÷ 2 or ½n is also fine).",
            "Bài 2.1, ý 4: viết x ÷ 3 dưới dạng phân số x/3; một nửa của n là n chia 2. Mark scheme chấp nhận n ÷ 2.",
            "Lesson 2.1, idea 4: write x ÷ 3 as the fraction x/3; half of n is n divided by 2. The mark scheme accepts n ÷ 2.") },
        { id: "b", marks: 1, ask: T("Viết biểu thức theo n cho số kẹo của Safia.", "Write an expression in terms of n for the number of sweets Safia has."),
          think: [T("Bắt đầu từ biểu thức của Angelique ở câu (a).", "Start from Angelique's expression in part (a)."),
            T("'Nhiều hơn 4' nghĩa là thêm phép tính nào vào biểu thức đó?", "'4 more' means adding which operation to that expression?")],
          links: [L(2, 1, 0), L(2, 1, 3)],
          fields: [txt(T("Safia", "Safia"), "n/2+4", ["n÷2+4", "4+n/2", "0.5n+4", "0,5n+4", "4+0.5n", "½n+4", "4+½n", "1/2n+4", "(n/2)+4", "(1/2)n+4"])],
          answer: A("Safia có n/2 + 4 cái kẹo (hoặc n ÷ 2 + 4).", "Safia has n/2 + 4 sweets (or n ÷ 2 + 4).",
            "Bài 2.1, ý 1: dùng chữ cho số chưa biết rồi ghép phép tính theo lời văn: số của Angelique cộng 4. Mark scheme: (biểu thức câu a) + 4.",
            "Lesson 2.1, idea 1: use a letter for the unknown and build the operations from the words: Angelique's number plus 4. Mark scheme: (their answer to a) + 4.") },
        { id: "c", marks: 2, ask: T("Viết biểu thức cho TỔNG số kẹo của cả ba bạn, ở dạng gọn nhất.", "Write an expression for the TOTAL number of sweets of all three friends, in its simplest form."),
          think: [T("Cộng ba biểu thức: của Carlos, của Angelique và của Safia.", "Add the three expressions: Carlos's, Angelique's and Safia's."),
            T("Hai nửa của n cộng lại được bao nhiêu n? Rồi gộp với phần của Carlos.", "Two halves of n make how many n? Then combine with Carlos's share."),
            T("Gộp các số hạng có n với nhau và các số không có chữ với nhau.", "Collect the terms with n together and the plain numbers together.")],
          links: [L(2, 3, 4), L(2, 1, 4)],
          fields: [txt(T("Tổng", "Total"), "2n+4", ["4+2n", "2×n+4"])],
          answer: A("n + n/2 + (n/2 + 4) = n + n + 4 = 2n + 4", "n + n/2 + (n/2 + 4) = n + n + 4 = 2n + 4",
            "Bài 2.3, ý 5: gộp các số hạng đồng dạng (n/2 + n/2 = n, rồi n + n = 2n). Mark scheme: 1 điểm cho n + n/2 + n/2 + 4 chưa rút gọn; 2 điểm cho 2n + 4.",
            "Lesson 2.3, idea 5: collect like terms (n/2 + n/2 = n, then n + n = 2n). Mark scheme: 1 mark for n + n/2 + n/2 + 4 not yet simplified; 2 marks for 2n + 4.") },
      ] },
    { id: "Q7", topic: T("Thứ tự phép tính và căn bậc hai", "Order of operations and square roots"), items: [
      { id: "a", marks: 1, ask: T("Eva viết: 5 + 3 × 2² = 32. Giải thích vì sao Eva SAI.", "Eva writes 5 + 3 × 2² = 32. Explain why Eva is NOT correct."),
        think: [T("Eva làm phép tính nào trước? Thử: 5 + 3 rồi … có ra 32 không?", "Which step did Eva do first? Try 5 + 3, then … does it give 32?"),
          T("Thứ tự đúng: lũy thừa trước, rồi nhân, cộng sau cùng. Tính lại theo thứ tự này.", "The correct order: powers first, then multiply, add last. Work it out again in that order.")],
        links: [L(1, 2, 4), L(2, 1, 2)],
        scheme: [P("Eva làm sai thứ tự phép tính (cộng 5 + 3 trước); đúng là 2² = 4, 3 × 4 = 12, 5 + 12 = 17 (hoặc viết phép tính đúng)",
          "Eva used the wrong order of operations (she added 5 + 3 first); correctly 2² = 4, 3 × 4 = 12, 5 + 12 = 17 (or show the correct working)",
          ["order", "thứ tự", "bidmas", "17", "first", "trước", "8 ×", "8 x"])],
        answer: A("Eva đã cộng 5 + 3 = 8 trước rồi 8 × 4 = 32 – sai thứ tự phép tính. Đúng: 2² = 4 ; 3 × 4 = 12 ; 5 + 12 = 17.",
          "Eva added 5 + 3 = 8 first, then 8 × 4 = 32 – the wrong order of operations. Correctly: 2² = 4 ; 3 × 4 = 12 ; 5 + 12 = 17.",
          "Bài 1.2, ý 5 và Bài 2.1, ý 3: ngoặc, lũy thừa, nhân chia, rồi mới cộng trừ. Mark scheme chấp nhận lời giải thích tương đương (không dùng BIDMAS) hoặc viết phép tính đúng.",
          "Lesson 1.2, idea 5 and Lesson 2.1, idea 3: brackets, powers, × ÷, then + −. The mark scheme accepts any equivalent explanation (did not use BIDMAS) or the correct working shown.") },
      { id: "b", marks: 2, ask: T("Tính √(94 − 3² × 5).", "Work out √(94 − 3² × 5)."),
        think: [T("Dấu căn giống một dấu ngoặc: tính hết bên trong trước.", "The root sign works like a bracket: work out everything inside first."),
          T("Bên trong: lũy thừa, rồi nhân, rồi mới trừ.", "Inside: the power, then multiply, then subtract."),
          T("Kết quả bên trong là một số chính phương quen thuộc. Số nào nhân với chính nó ra số đó?", "The inside comes to a familiar square number. Which number times itself makes it?")],
        links: [L(1, 2, 4), L(1, 3, 0), L(1, 4, 0)], fields: [num("=", 7)],
        answer: A("3² = 9 ; 9 × 5 = 45 ; 94 − 45 = 49 ; √49 = 7", "3² = 9 ; 9 × 5 = 45 ; 94 − 45 = 49 ; √49 = 7",
          "Bài 1.2, ý 5: lũy thừa trước, nhân rồi mới trừ; Bài 1.3, ý 1: √ chỉ lấy căn dương. Mark scheme: 1 điểm khi viết được √(94 − 45) hoặc tốt hơn.",
          "Lesson 1.2, idea 5: powers first, multiply, then subtract; Lesson 1.3, idea 1: √ means the positive root. Mark scheme: 1 mark for √(94 − 45) or better.") },
    ] },
    { id: "Q8", topic: T("Phân tích thành nhân tử", "Factorising"), items: [
      { id: "a", marks: 1, ask: T("Phân tích thành nhân tử: 12x − 40", "Factorise 12x − 40"),
        think: [T("Số lớn nhất chia hết cả 12 và 40 là số nào?", "What is the largest number that divides both 12 and 40?"),
          T("Đặt số đó ra ngoài ngoặc, chia từng số hạng cho nó. Mở ngoặc lại để kiểm tra.", "Put it outside the bracket and divide each term by it. Expand again to check.")],
        links: [L(2, 4, 1), L(2, 4, 3), L(2, 4, 4)],
        fields: [txt(T("Kết quả", "Answer"), "4(3x-10)", ["4×(3x-10)", "(3x-10)×4", "(3x-10)4", "4(-10+3x)"])],
        answer: A("ƯCLN của 12 và 40 là 4; chia từng số hạng cho 4. Kiểm tra: 4 × 3x − 4 × 10 = 12x − 40. Kết quả: 12x − 40 = 4(3x − 10)",
          "The HCF of 12 and 40 is 4: 12x − 40 = 4(3x − 10). Check: 4 × 3x − 4 × 10 = 12x − 40.",
          "Bài 2.4, ý 2: đặt ƯCLN ra ngoài ngoặc; ý 4: phải lấy ƯCLN lớn nhất, 2(6x − 20) là chưa xong.",
          "Lesson 2.4, idea 2: take the HCF outside the bracket; idea 4: use the HIGHEST common factor – 2(6x − 20) is not finished.") },
      { id: "b", marks: 2, ask: T("Phân tích thành nhân tử: 17y² + 34y", "Factorise 17y² + 34y"),
        think: [T("Tìm ƯCLN của hai hệ số 17 và 34 trước (34 = 17 × mấy?).", "Find the HCF of the numbers 17 and 34 first (34 = 17 × what?)."),
          T("Cả hai số hạng có chung chữ nào? y² = y × y.", "Which letter do both terms share? y² = y × y."),
          T("Đặt cả phần số lẫn phần chữ chung ra ngoài, rồi chia từng số hạng.", "Take out both the common number and the common letter, then divide each term.")],
        links: [L(2, 4, 2), L(2, 4, 3), L(2, 4, 4)],
        fields: [txt(T("Kết quả", "Answer"), "17y(y+2)", ["17y(2+y)", "17y×(y+2)", "(y+2)17y", "(y+2)×17y"])],
        answer: A("ƯCLN của 17y² và 34y là 17y; chia từng số hạng cho 17y. Kiểm tra: 17y × y + 17y × 2 = 17y² + 34y. Kết quả: 17y² + 34y = 17y(y + 2)",
          "The HCF of 17y² and 34y is 17y: 17y² + 34y = 17y(y + 2). Check: 17y × y + 17y × 2.",
          "Bài 2.4, ý 3: ƯCLN gồm cả hệ số lẫn chữ (ƯCLN của x² và 5x là x). Mark scheme: 1 điểm cho phân tích một phần như y(17y + 34) hoặc 17(y² + 2y).",
          "Lesson 2.4, idea 3: the HCF includes the number and the letter (HCF of x² and 5x is x). Mark scheme: 1 mark for a partial factorisation such as y(17y + 34) or 17(y² + 2y).") },
    ] },
    { id: "Q9", topic: T("Chia số thập phân cho 0.01 và 0.1", "Dividing a decimal by 0.01 and 0.1"), items: [
      { id: "a", marks: 1, ask: T("Điền số còn thiếu: 72.9 ÷ 0.01 = … ÷ 0.1", "Fill in the missing number: 72.9 ÷ 0.01 = … ÷ 0.1"),
        think: [T("Chia cho 0.01 giống nhân với bao nhiêu? Tính vế trái trước.", "Dividing by 0.01 is the same as multiplying by what? Work out the left-hand side first."),
          T("Chia cho 0.1 giống nhân với 10. Vậy số nào nhân 10 thì ra kết quả vế trái?", "Dividing by 0.1 is the same as multiplying by 10. Which number times 10 gives the left-hand side?")],
        links: [L(3, 1, 2), L(3, 1, 4)], fields: [num("…", 729)],
        answer: A("72.9 ÷ 0.01 = 72.9 × 100 = 7290. Cần … × 10 = 7290 nên … = 729 (kiểm tra: 729 ÷ 0.1 = 7290).",
          "72.9 ÷ 0.01 = 72.9 × 100 = 7290. We need … × 10 = 7290, so … = 729 (check: 729 ÷ 0.1 = 7290).",
          "Bài 3.1, ý 3: chia cho 0,1 là nhân 10, chia cho 0,01 là nhân 100. Ý 5: nhân cả số bị chia và số chia với 10 thì thương không đổi (72,9 ÷ 0,01 = 729 ÷ 0,1).",
          "Lesson 3.1, idea 3: ÷ 0.1 means × 10 and ÷ 0.01 means × 100. Idea 5: multiplying both numbers by 10 keeps the answer the same (72.9 ÷ 0.01 = 729 ÷ 0.1).") },
    ] },
    { id: "Q10", topic: T("Trung điểm của đoạn thẳng", "The midpoint of a line segment"), items: [
      { id: "a", marks: 1, ask: T("A(3, 9) và B(4, −1). Tìm tọa độ trung điểm của AB.", "A(3, 9) and B(4, −1). Find the coordinates of the midpoint of AB."),
        think: [T("Trung điểm nằm chính giữa: hoành độ của nó là trung bình của hai hoành độ.", "The midpoint is exactly halfway: its x-coordinate is the mean of the two x-coordinates."),
          T("Làm tương tự với tung độ. Cẩn thận với số âm: 9 + (−1) bằng bao nhiêu?", "Do the same with the y-coordinates. Careful with the negative: what is 9 + (−1)?")],
        links: [L(14, 2, 1), L(14, 2, 0)],
        fields: [num(T("hoành độ x", "x-coordinate"), 3.5), num(T("tung độ y", "y-coordinate"), 4)],
        answer: A("x = (3 + 4) ÷ 2 = 3.5 ; y = (9 + (−1)) ÷ 2 = 8 ÷ 2 = 4 . Trung điểm (3.5, 4 )",
          "x = (3 + 4) ÷ 2 = 3.5 ; y = (9 + (−1)) ÷ 2 = 8 ÷ 2 = 4 . Midpoint (3.5, 4 )",
          "Bài 14.2, ý 2: trung điểm = (trung bình hoành độ, trung bình tung độ). Mark scheme chấp nhận 3½ thay cho 3.5.",
          "Lesson 14.2, idea 2: midpoint = (mean of the x-coordinates, mean of the y-coordinates). The mark scheme accepts 3½ for 3.5.") },
      { id: "b", marks: 2, ask: T("D là trung điểm của CE, với C = (−5, …), D = (3, 10), E = (…, 8). Điền hai tọa độ còn thiếu.",
        "D is the midpoint of CE, with C = (−5, …), D = (3, 10) and E = (…, 8). Fill in the two missing coordinates."),
        think: [T("Theo trục x: đi từ C (−5) tới D (3) là bao nhiêu bước? Từ D tới E phải đi thêm đúng bấy nhiêu bước.", "Along x: how many steps from C (−5) to D (3)? From D to E you go the same number of steps again."),
          T("Theo trục y: E thấp hơn D bao nhiêu? Vậy C phải cao hơn D bấy nhiêu.", "Along y: how far below D is E? Then C must be that far above D."),
          T("Kiểm tra bằng cách tính lại trung điểm của C và E.", "Check by working out the midpoint of C and E again.")],
        links: [L(14, 2, 2), L(14, 2, 4)],
        fields: [num(T("tung độ y của C", "y-coordinate of C"), 12), num(T("hoành độ x của E", "x-coordinate of E"), 11)],
        answer: A("C: 10 + (10 − 8) = 12 , tức C = (−5, 12 ). E: 3 + (3 − (−5)) = 11 , tức E = ( 11 , 8). Kiểm tra: (−5 + 11) ÷ 2 = 3 và (12 + 8) ÷ 2 = 10.",
          "C: 10 + (10 − 8) = 12 , so C = (−5, 12 ). E: 3 + (3 − (−5)) = 11 , so E = ( 11 , 8). Check: (−5 + 11) ÷ 2 = 3 and (12 + 8) ÷ 2 = 10.",
          "Bài 14.2, ý 3: biết trung điểm M và một đầu mút A thì đầu mút kia là 2·M − A (từng tọa độ): 2 × 10 − 8 và 2 × 3 − (−5). Mark scheme: 1 điểm mỗi số đúng, đúng vị trí.",
          "Lesson 14.2, idea 3: with midpoint M and one end A, the other end is 2·M − A (each coordinate): 2 × 10 − 8 and 2 × 3 − (−5). Mark scheme: 1 mark for each correct value in the right place.") },
    ] },
    { id: "Q11", topic: T("Lũy thừa với số mũ 0", "A power with index 0"), items: [
      { id: "a", marks: 1, ask: T("Viết giá trị của 13⁰.", "Write down the value of 13⁰."),
        think: [T("Trong bảng lũy thừa 13³, 13², 13¹, …, mỗi bước sang trái là chia cho 13.", "In the table of powers 13³, 13², 13¹, …, each step to the left divides by 13."),
          T("13¹ = 13. Chia tiếp cho 13 được bao nhiêu?", "13¹ = 13. Divide by 13 once more: what do you get?")],
        links: [L(1, 4, 1)], fields: [num(T("13⁰ =", "13⁰ ="), 1)],
        answer: A("13⁰ = 13¹ ÷ 13 = 1", "13⁰ = 13¹ ÷ 13 = 1",
          "Bài 1.4, ý 2: đi sang trái trong bảng lũy thừa là chia cho cơ số, nên 5¹ = 5 và 5⁰ = 1. Mọi số khác 0 mũ 0 đều bằng 1 (không phải 0, không phải 13).",
          "Lesson 1.4, idea 2: moving left in a table of powers divides by the base, so 5¹ = 5 and 5⁰ = 1. Any non-zero number to the power 0 is 1 (not 0, not 13).") },
    ] },
  ] });
})();
